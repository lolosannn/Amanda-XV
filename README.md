# Invitación XV Amanda

Invitación digital general (un solo link para todos), pensada primero para celular.

- `index.html` — estructura.
- `css/style.css` — diseño (azul noche, dorado y marfil; Great Vibes, Cormorant Garamond y Jost).
- `js/config.js` — **datos del evento: editá acá** fecha, hora, lugar, dress code, Google Forms, alias.
- `js/main.js` — efecto de scroll de la portada, cuenta regresiva, mapa, agendar, galerías.

## Fotos y GIFs

Subí los archivos a `images/` **con estos nombres exactos** (si falta alguno, la página muestra
un recuadro indicando qué archivo va ahí):

| Archivo | Dónde aparece |
|---|---|
| `portada.jpg` | Foto grande del inicio (vertical, cara centrada arriba). Al scrollear se encuadra y se dibuja "Mis XV". |
| `gif-1.mp4` (+ `gif-1-poster.jpg`) | Arco debajo de la frase de bienvenida. Es el GIF convertido a video en bucle (pesa mucho menos). |
| `foto-1.jpg` a `foto-3.jpg` | Polaroids que entran volando desde los costados |
| `momentos/` (cualquier nombre) | Dos filas de fotos que se deslizan ("Momentos"). Después de subir, correr `python3 tools/actualizar_momentos.py`: recorta todas igual y actualiza `js/momentos.js`. |
| `gif-2.gif`, `gif-3.gif` | Dos marcos verticales debajo de la tira |
| `foto-10.jpg` a `foto-12.jpg` | Fondo que va cambiando en "¿Me acompañás?" |
| `foto-13.jpg` | Foto redonda del cierre |
| `dress-traje.png`, `dress-vestido.png` | (Opcional) Ilustraciones del dress code, PNG con fondo transparente. Si no están, se usan los dibujos SVG. |

Tip: los GIFs conviene que pesen menos de 3–4 MB cada uno para que carguen rápido en el celular.

## Publicar en GitHub Pages

Settings → Pages → Source: **Deploy from a branch** → elegí la rama y la carpeta `/ (root)`.
