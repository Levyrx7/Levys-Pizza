/**
 * Nube del plan de Levy's Pizza Artesanal.
 * Guarda en esta hoja de Google los datos de la app, para que todos los teléfonos vean lo mismo.
 *
 * No hace falta cambiar nada. La primera vez que la app se conecta, este código guarda su clave
 * y desde ese momento solo responde a los teléfonos que tengan esa misma clave.
 * Si pierden la clave: arriba escojan la función "borrarClave", toquen Ejecutar y vuelvan a conectar.
 */
var HOJA_DATOS = 'Datos de la app';
var HOJA_MESES = 'Mes a mes';
var CAMPOS = [
  ['ventas', 'Ventas'], ['pedidos', 'Pedidos'], ['nuevos', 'Pedidos de clientes nuevos'],
  ['recuperados', 'Pedidos de clientes recuperados'], ['compras', 'Compras'], ['fijos', 'Gastos fijos'],
  ['personal', 'Personal pagado'], ['deuda', 'Cuota de la deuda'], ['inversion', 'Inversión del plan'],
  ['sueldo', 'Sueldo de Papá'], ['resenas', 'Reseñas en Google'], ['nota', 'Nota']
];

function doGet() {
  return responder({ ok: true, app: 'levys-plan', mensaje: 'La nube del plan está funcionando.' });
}

function doPost(e) {
  var pedido;
  try {
    pedido = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return responder({ ok: false, error: 'pedido-invalido' });
  }
  return responder(atender(pedido));
}

function atender(p) {
  if (!p || p.app !== 'levys-plan' || !p.clave) return { ok: false, error: 'falta-clave' };
  var candado = LockService.getScriptLock();
  candado.waitLock(20000);
  try {
    var props = PropertiesService.getScriptProperties();
    var guardada = props.getProperty('CLAVE');
    if (!guardada) props.setProperty('CLAVE', String(p.clave));
    else if (guardada !== String(p.clave)) return { ok: false, error: 'clave-incorrecta' };

    var hoja = hojaDe(HOJA_DATOS, ['Dato', 'Valor', 'Cambiado (ms)', 'Dispositivo'], 'A:B');
    var datos = leerDatos(hoja);
    var cambios = 0;
    (p.items || []).forEach(function (it) {
      if (!it || typeof it.k !== 'string' || it.k.length > 80) return;
      var t = Number(it.t) || 0;
      var actual = datos[it.k];
      if (!actual || t > actual.t) {
        datos[it.k] = { v: JSON.stringify(it.v === undefined ? null : it.v), t: t, d: String(p.dispositivo || '').slice(0, 40) };
        cambios++;
      }
    });
    if (cambios) {
      escribirDatos(hoja, datos);
      escribirMeses(datos);
    }
    var items = Object.keys(datos).map(function (k) { return { k: k, v: JSON.parse(datos[k].v), t: datos[k].t }; });
    return { ok: true, ahora: Date.now(), items: items };
  } finally {
    candado.releaseLock();
  }
}

function hojaDe(nombre, encabezado, columnasTexto) {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = libro.getSheetByName(nombre);
  if (!hoja) {
    hoja = libro.insertSheet(nombre);
    hoja.getRange(1, 1, 1, encabezado.length).setValues([encabezado]).setFontWeight('bold');
    hoja.setFrozenRows(1);
    hoja.getRange(columnasTexto).setNumberFormat('@');
  }
  return hoja;
}

function leerDatos(hoja) {
  var datos = {};
  var n = hoja.getLastRow();
  if (n < 2) return datos;
  hoja.getRange(2, 1, n - 1, 4).getValues().forEach(function (f) {
    if (f[0]) datos[String(f[0])] = { v: String(f[1]), t: Number(f[2]) || 0, d: String(f[3] || '') };
  });
  return datos;
}

function escribirDatos(hoja, datos) {
  var filas = Object.keys(datos).sort().map(function (k) { return [k, datos[k].v, datos[k].t, datos[k].d]; });
  var n = hoja.getLastRow();
  if (n > 1) hoja.getRange(2, 1, n - 1, 4).clearContent();
  if (filas.length) hoja.getRange(2, 1, filas.length, 4).setValues(filas);
}

function escribirMeses(datos) {
  var encabezado = ['Mes'].concat(CAMPOS.map(function (c) { return c[1]; }));
  var hoja = hojaDe(HOJA_MESES, encabezado, 'A:A');
  var filas = [];
  Object.keys(datos).filter(function (k) { return k.indexOf('real:') === 0; }).sort().forEach(function (k) {
    var v = JSON.parse(datos[k].v);
    if (!v) return;
    filas.push([k.slice(5)].concat(CAMPOS.map(function (c) { return v[c[0]] === undefined ? '' : v[c[0]]; })));
  });
  var n = hoja.getLastRow();
  if (n > 1) hoja.getRange(2, 1, n - 1, encabezado.length).clearContent();
  if (filas.length) hoja.getRange(2, 1, filas.length, encabezado.length).setValues(filas);
}

function responder(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Para empezar con una clave nueva: escoja esta función arriba y toque Ejecutar. */
function borrarClave() {
  PropertiesService.getScriptProperties().deleteProperty('CLAVE');
}
