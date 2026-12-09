# Palabras y Amigos

App web de actividades de lenguaje para alumnado autista sin lectoescritura. Tiene cinco áreas: vocabulario, inferencias, construcción de frases, conceptos básicos y pragmática, cada una con 3 niveles.

Todas las respuestas se eligen con pictogramas. Cada pictograma lleva su palabra escrita y un marco de color según la clave Fitzgerald:

- Personas: amarillo
- Nombres: naranja
- Verbos: verde
- Descriptivos: azul
- Social: rosa
- Otros: gris

## Uso
Versión web: https://ismalogo.github.io/palabras-y-amigos/

**Instalar como app** (funciona sin internet una vez abierta):
- Android / Chrome: menú ⋮ → *Instalar aplicación* (o *Añadir a pantalla de inicio*).
- iPad / iPhone (Safari): botón Compartir → *Añadir a pantalla de inicio*.
- Ordenador (Chrome/Edge): icono de instalar en la barra de direcciones.

**Acceso** (panel del profesional → Ajustes): táctil, mirada (selección por fijación con tiempo configurable) o barrido con pulsador (cualquier clic, toque, Espacio o Intro elige la casilla resaltada).

Abre `index.html` en el navegador. No necesita servidor ni instalación.

Para abrir el panel del profesional, mantén pulsado el engranaje.

## Estructura
- `index.html`: estilos y marcado.
- `content.js`: léxico (palabra → pictograma ARASAAC y categoría Fitzgerald) y bancos de ítems.
- `app.js`: motor de la app.
- `p/`: pictogramas.
- `l/`: láminas.

## Licencias y créditos
- Pictogramas: Sergio Palao. Origen: ARASAAC (https://arasaac.org). Licencia: CC BY-NC-SA. Propiedad: Gobierno de Aragón (España).
- Láminas: Soyvisual (Fundación Orange), CC BY-NC-SA.
- Uso no comercial. Las obras derivadas se comparten con la misma licencia.
