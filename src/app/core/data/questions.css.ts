import { Question } from '../models/question.model';

export const CSS_QUESTIONS: Question[] = [
  {
    id: 'css-01',
    category: 'css',
    level: 'junior',
    kind: 'tecnica',
    prompt: 'Explicá el box model. ¿Qué cambia con box-sizing: border-box?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Capas',
        explanation: 'Todo elemento tiene content, padding, border y margin.',
        example: 'width: 200px; padding: 16px; border: 1px solid;',
      },
      {
        title: 'content-box',
        explanation:
          'El width aplica solo al contenido. Padding y border se suman y el elemento termina más ancho.',
        example: '200 + 32 + 2 = 234px de ancho usado.',
      },
      {
        title: 'border-box',
        explanation:
          'El width incluye padding y border. El layout se vuelve más predecible, por eso suele ser el default de un reset.',
        example: '*, *::before, *::after { box-sizing: border-box; }',
      },
    ],
    sampleAnswer:
      'El box model suma contenido, padding, borde y margen. Con border-box el width ya incluye padding y borde, así que las medidas cierran mejor.',
  },
  {
    id: 'css-02',
    category: 'css',
    level: 'junior',
    kind: 'tecnica',
    prompt: '¿Cuándo usarías Flexbox y cuándo Grid?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Flexbox',
        explanation:
          'Piensa en una dimensión: una fila o una columna. Ideal para alinear, distribuir y armar barras o cards en línea.',
        example: 'display: flex; justify-content: space-between; align-items: center;',
      },
      {
        title: 'Grid',
        explanation:
          'Piensa en dos dimensiones: filas y columnas a la vez. Ideal para el layout general de una página.',
        example: 'grid-template-columns: 240px 1fr;',
      },
      {
        title: 'Combinarlos',
        explanation: 'Grid puede definir la página y Flexbox el interior de cada bloque.',
        example: 'Sidebar + contenido en Grid; botones de la card en Flex.',
      },
    ],
    sampleAnswer:
      'Uso Flexbox para alinear en un eje y Grid para layouts de dos dimensiones. En una app real los combino.',
  },
  {
    id: 'css-03',
    category: 'css',
    level: 'semisenior',
    kind: 'tecnica',
    prompt: '¿Cómo se calcula la especificidad? ¿Qué rol tienen !important y el orden de aparición?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Peso',
        explanation:
          'Inline gana a IDs, IDs ganan a clases/atributos/pseudo-clases, y esas ganan a elementos.',
        example: '#app .card h2 es más específico que .card h2.',
      },
      {
        title: 'Empate',
        explanation: 'Si la especificidad empata, gana la regla que aparece después.',
        example: 'Dos clases iguales: importa el orden en el CSS.',
      },
      {
        title: '!important',
        explanation:
          'Rompe la cascada normal y escala mal. Conviene resolver el selector o usar capas antes de recurrir a él.',
        example: 'Preferir .button.primary sobre .button { color: red !important; }',
      },
    ],
    sampleAnswer:
      'La cascada mira origen, especificidad y orden. !important es un último recurso; primero ajusto selectores y estructura.',
  },
  {
    id: 'css-04',
    category: 'css',
    level: 'semisenior',
    kind: 'capciosa',
    prompt: 'Un modal tiene z-index: 9999 y igual queda debajo del header. ¿Qué puede estar pasando?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Contexto de apilamiento',
        explanation:
          'z-index no compite contra toda la página. Compite dentro del stacking context que lo contiene.',
        example: 'Un padre con opacity, transform o z-index crea un contexto nuevo.',
      },
      {
        title: 'Diagnóstico',
        explanation:
          'Hay que mirar ancestros, no solo el número del modal. A veces el header vive en otro contexto más alto.',
        example: 'El layout con transform: translateZ(0) puede encerrar al modal.',
      },
      {
        title: 'Solución',
        explanation:
          'Portalear el modal al body, o corregir el stacking context del ancestro, suele ser más sano que subir el z-index.',
        example: 'Renderizar el overlay fuera del contenedor transformado.',
      },
    ],
    sampleAnswer:
      'El z-index alto no alcanza si un ancestro crea un stacking context. Revisaría transforms, opacity y isolation, y sacaría el modal de ese árbol.',
  },
  {
    id: 'css-05',
    category: 'css',
    level: 'senior',
    kind: 'tecnica',
    prompt: '¿Qué aportan las container queries frente a las media queries?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Media queries',
        explanation: 'Miran el viewport. Sirven para el layout general de la página.',
        example: '@media (max-width: 720px) { ... }',
      },
      {
        title: 'Container queries',
        explanation:
          'Miran el tamaño del contenedor. Un mismo componente puede verse distinto en una sidebar o en el contenido principal.',
        example: '@container (min-width: 400px) { .card { grid-template-columns: 80px 1fr; } }',
      },
      {
        title: 'Diseño de componentes',
        explanation:
          'Hacen a los componentes más reutilizables porque dejan de depender del ancho de la ventana.',
        example: 'Una card de pregunta se apila sola cuando su columna es angosta.',
      },
    ],
    sampleAnswer:
      'Las media queries responden al viewport y las container queries al espacio real del componente. Eso mejora la reutilización.',
  },
  {
    id: 'css-06',
    category: 'css',
    level: 'semisenior',
    kind: 'capciosa',
    prompt: 'Dos bloques seguidos tienen margin-top y margin-bottom. El espacio entre ellos no es la suma. ¿Por qué?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Colapso de márgenes',
        explanation:
          'Los márgenes verticales de bloques adyacentes se colapsan: queda el mayor de los dos, no la suma.',
        example: 'margin-bottom: 24px y margin-top: 16px dejan 24px.',
      },
      {
        title: 'Cuándo no colapsa',
        explanation:
          'Padding, border, overflow distinto de visible, flex o grid suelen impedir el colapso.',
        example: 'Un padre con display: flex ya no colapsa márgenes de sus hijos.',
      },
      {
        title: 'Práctica',
        explanation:
          'Muchos equipos usan gap en flex/grid para espaciar y evitan pelearse con márgenes colapsados.',
        example: 'display: grid; gap: 16px;',
      },
    ],
    sampleAnswer:
      'Es el colapso de márgenes verticales. Queda el margen mayor. Para layouts nuevos prefiero gap en flex o grid.',
  },
  {
    id: 'css-07',
    category: 'css',
    level: 'junior',
    kind: 'tecnica',
    prompt: 'Explicá relative, absolute, fixed y sticky con un caso de UI cada uno.',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'relative',
        explanation:
          'El elemento sigue en el flujo, pero puede desplazarse y servir de referencia para hijos absolutos.',
        example: 'Una card relative con un badge absolute en la esquina.',
      },
      {
        title: 'absolute y fixed',
        explanation:
          'absolute se ancla al ancestro posicionado. fixed se ancla al viewport.',
        example: 'Un tooltip absolute; un botón de ayuda fixed abajo a la derecha.',
      },
      {
        title: 'sticky',
        explanation:
          'Se comporta como relative hasta un umbral y después queda pegado mientras su contenedor siga visible.',
        example: 'Un encabezado de tabla sticky dentro del panel con scroll.',
      },
    ],
    sampleAnswer:
      'relative reserva espacio y sirve de ancla, absolute sale del flujo respecto de un ancestro, fixed se pega al viewport y sticky combina ambos según el scroll.',
  },
  {
    id: 'css-08',
    category: 'css',
    level: 'senior',
    kind: 'razonamiento',
    prompt:
      'Tenés que tematizar una app con modo claro y oscuro sin duplicar todos los componentes. ¿Cómo lo encararías?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Tokens',
        explanation:
          'Los componentes usan variables semánticas: fondo, texto, borde, acento. No colores sueltos.',
        example: 'background: var(--bg-elevated); color: var(--ink);',
      },
      {
        title: 'Cambio de tema',
        explanation:
          'Un atributo en html o una clase redefine los tokens. Los componentes no se enteran del tema.',
        example: '[data-theme="dark"] { --bg: #161411; --ink: #f4efe4; }',
      },
      {
        title: 'Preferencia',
        explanation:
          'Podés respetar prefers-color-scheme y permitir un override guardado en LocalStorage.',
        example: 'Si no hay elección, seguir el sistema.',
      },
    ],
    sampleAnswer:
      'Definiría tokens CSS semánticos y cambiaría el tema redefiniendo esas variables. Los componentes consumen tokens, no paletas duplicadas.',
  },
];
