# Levys-Pizza

App del plan de reestructuración de Levy's Pizza Artesanal (San Rafael de Heredia) para 2027 a 2029: estrategias, metas, hoja de ruta, punto de equilibrio y el cierre de cada mes con semáforo. Funciona sin internet.

## Abrirla

- **En el teléfono:** cuando GitHub Pages esté activo, la dirección es `https://levyrx7.github.io/Levys-Pizza/`. Ábrala una vez con internet e instálela:
  - Android, con Chrome: menú ⋮, luego **Instalar app** o **Agregar a la pantalla principal**.
  - iPhone, con Safari: botón **Compartir**, luego **Agregar a inicio**.
  Desde el ícono abre sin internet.
- **En la computadora:** descargue el repositorio (botón **Code**, luego **Download ZIP**), descomprímalo y abra `index.html` con doble clic.

## Activar GitHub Pages (una sola vez)

1. En el repositorio, toque **Settings** y en la columna de la izquierda **Pages**.
2. En **Build and deployment**, en **Source**, escoja **Deploy from a branch**.
3. Escoja la rama `main` y la carpeta `/ (root)`, y toque **Save**.
4. En unos minutos aparece la dirección arriba en esa misma página.

## Qué hay en el repositorio

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa. Abre sola, sin internet. |
| `sw.js` | Guarda la app en el teléfono para que abra sin internet. |
| `manifest.webmanifest` y `icons/` | Nombre e ícono cuando se instala en el teléfono. |
| `.nojekyll` | Le dice a GitHub Pages que publique los archivos tal como están. |
| `nube/Codigo.gs` | Código para la hoja de Google que sincroniza los teléfonos (ver abajo). |
| `LICENCIA-FUENTES.txt` | Licencia de las letras de la app (SIL Open Font License). |

## Conectar la nube (varios teléfonos)

Con la nube, lo que se anota en un teléfono aparece en los demás, y los datos quedan en una hoja de Google del Drive. Se configura una sola vez, mejor en la computadora.

1. Abra `sheets.new` con la cuenta de Google donde quieren guardar los datos. Póngale de nombre *Levy's plan datos*.
2. En la hoja, toque **Extensiones** y luego **Apps Script**. Borre lo que aparece, pegue el código de `nube/Codigo.gs` (también se copia desde la app, en **Más**, luego **Nube**) y guarde.
3. Toque **Implementar**, luego **Nueva implementación**, escoja **Aplicación web**, deje *Ejecutar como: Yo*, escoja *Quién tiene acceso: Cualquier usuario* y toque **Implementar**. Autorice con su cuenta; si Google dice que la app no está verificada, toque **Configuración avanzada** y luego **Ir a… (no seguro)**: es su propio código y solo toca esa hoja.
4. Copie la **URL de la aplicación web** (termina en `/exec`), péguela en la app, en **Nube**, y toque **Conectar**.
5. Para los otros teléfonos: en la app conectada toque **Copiar los datos de conexión**, mándelos por WhatsApp y péguelos en **Nube** del otro teléfono.

Quien tenga los datos de conexión puede ver y cambiar el plan: compártalos solo con la familia. Sin internet, lo anotado queda en el teléfono y se envía al volver la conexión. Si dos personas cambian el mismo dato, queda el cambio más reciente.

## Dónde quedan los datos

- Lo que se anota cada mes se guarda en el navegador del teléfono o la computadora donde se usa la app y, con la nube conectada, en la hoja de Google. **Nunca se sube a GitHub.** Este repositorio es público: cualquiera con la dirección puede ver el plan y las cifras de partida, pero no los meses anotados.
- Sin la nube, cada teléfono tiene sus propios datos. Conviene que una persona lleve la app "oficial".
- Cada mes, en **Respaldo**, toque **Descargar la copia** y guárdela en WhatsApp, el correo o una memoria. Con esa copia se pasan los datos a otro teléfono (**Respaldo**, luego **Cargar una copia**).
- **Descargar el Excel** arma un archivo `.xlsx` con la meta y lo real de cada mes, y otra hoja con los supuestos.

## Cómo poner una versión nueva

1. Descargue una copia de respaldo en la app, por si acaso.
2. En el repositorio, toque **Add file**, luego **Upload files**, y suba los archivos nuevos con los mismos nombres. Guarde el cambio.
3. El teléfono recibe la versión nueva la próxima vez que abra la app con internet. Los meses anotados no se pierden, porque están en el teléfono y no en los archivos.

## Qué tiene la app

- **Inicio:** cómo vamos, las tareas de la semana, la tira de los meses con su color, las metas con la fecha del plan y la fecha "con lo que llevan", el avance de cada estrategia y el gráfico de ventas con el pronóstico.
- **Plan:** las 5 estrategias, las metas a 6 meses, 12 meses y 3 años, el plan operativo con 30 acciones, los fundamentos y los casos de éxito.
- **Ruta:** semana a semana las primeras 12 semanas, mes a mes el resto de 2027 y por semestre 2028 y 2029, con casillas para marcar.
- **Mes a mes:** la meta y lo real de cada mes, y el formulario para anotar el cierre.
- **Punto de equilibrio**, **Supuestos** (se pueden cambiar y todo se recalcula), **Nube** (varios teléfonos), **Cómo usar** y **Respaldo**.

Toda cifra marcada [SUPUESTO] es una estimación que se corrige con los registros del 14 de diciembre de 2026 al 10 de enero de 2027.

## Letras

Public Sans (U.S. Web Design System) y Zilla Slab (Mozilla), con licencia SIL Open Font License 1.1. El texto de la licencia está en `LICENCIA-FUENTES.txt`.
