import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Suaviza la rueda del mouse. En pantallas táctiles el scroll sigue siendo nativo
// y Lenis respeta `prefers-reduced-motion` por defecto.
// Para excluir un elemento con scroll propio: atributo `data-lenis-prevent`.
new Lenis({
  autoRaf: true,
  lerp: 0.14, // Más alto = más directo (por defecto 0.1)
  anchors: true,
  // Con un modal, el menú lateral o un select abierto, el body queda bloqueado:
  // se deja el scroll nativo para no mover la página de fondo
  virtualScroll: () => getComputedStyle(document.body).overflowY !== 'hidden',
});
