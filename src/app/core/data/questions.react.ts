import { Question } from '../models/question.model';

export const REACT_QUESTIONS: Question[] = [
  {
    id: 'rx-01',
    category: 'react',
    level: 'junior',
    kind: 'tecnica',
    prompt: '¿Qué hace useState y por qué no alcanza con una variable let dentro del componente?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Re-render',
        explanation:
          'React vuelve a ejecutar el componente. Una variable local se reinicia; el estado de useState persiste entre renders.',
        example: 'const [count, setCount] = useState(0);',
      },
      {
        title: 'Actualización',
        explanation:
          'setCount agenda un nuevo render. Si el próximo valor depende del anterior, conviene la forma funcional.',
        example: 'setCount((n) => n + 1);',
      },
      {
        title: 'Inmutabilidad',
        explanation: 'Para objetos y arrays hay que crear una referencia nueva, no mutar la anterior.',
        example: 'setItems((items) => [...items, next]);',
      },
    ],
    sampleAnswer:
      'useState conserva el valor entre renders y dispara la actualización de la UI. Una variable let se pierde en cada ejecución del componente.',
  },
  {
    id: 'rx-02',
    category: 'react',
    level: 'junior',
    kind: 'tecnica',
    prompt: '¿Por qué React pide una key en las listas? ¿Qué pasa si usás el índice?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Identidad',
        explanation:
          'La key le dice a React qué ítem es cuál entre renders, para reutilizar estado y DOM.',
        example: 'questions.map((q) => <Card key={q.id} question={q} />)',
      },
      {
        title: 'Índice como key',
        explanation:
          'Si la lista se reordena o se filtra, el índice cambia y React puede mezclar estado de inputs o animaciones.',
        example: 'Un input de la fila 2 puede “saltar” a otra pregunta.',
      },
      {
        title: 'Key estable',
        explanation: 'Usá un id de negocio estable. El índice solo es aceptable en listas estáticas que no se reordenan.',
        example: 'key={question.id}',
      },
    ],
    sampleAnswer:
      'La key identifica cada ítem. El índice falla cuando la lista cambia de orden o tamaño, porque React asocia mal el estado interno.',
  },
  {
    id: 'rx-03',
    category: 'react',
    level: 'semisenior',
    kind: 'tecnica',
    prompt: 'Contá los errores más comunes con useEffect y cómo los evitarías.',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Dependencias',
        explanation:
          'Si omitís una dependencia, el efecto lee un valor viejo. Si ponés un objeto nuevo en cada render, el efecto corre de más.',
        example: 'Incluir query y no crear options inline sin memo.',
      },
      {
        title: 'Limpieza',
        explanation:
          'Suscripciones, timers y requests necesitan cleanup para no actualizar un componente desmontado.',
        example: 'return () => controller.abort();',
      },
      {
        title: 'Efectos innecesarios',
        explanation:
          'Derivar datos durante el render o manejar un evento en el handler suele ser más simple que sincronizar con useEffect.',
        example: 'const fullName = `${first} ${last}`; no hace falta un effect.',
      },
    ],
    sampleAnswer:
      'Cuido dependencias, limpio efectos y no uso useEffect para calcular valores que puedo derivar en el render.',
  },
  {
    id: 'rx-04',
    category: 'react',
    level: 'semisenior',
    kind: 'capciosa',
    prompt:
      'Un setInterval dentro de useEffect muestra un contador que se queda pegado o salta de a dos. ¿Qué está pasando?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Closure viejo',
        explanation:
          'El intervalo captura el count del render en que se creó. Si las dependencias están vacías, nunca ve el valor nuevo.',
        example: 'setInterval(() => setCount(count + 1), 1000) usa un count stale.',
      },
      {
        title: 'Forma funcional',
        explanation: 'Actualizar con el valor previo evita depender del count capturado.',
        example: 'setCount((n) => n + 1);',
      },
      {
        title: 'Doble montaje',
        explanation:
          'En Strict Mode de desarrollo, React monta, desmonta y vuelve a montar. Sin cleanup, quedan dos intervalos.',
        example: 'return () => clearInterval(id);',
      },
    ],
    sampleAnswer:
      'Suele ser un closure stale o un intervalo sin cleanup. Usaría setCount funcional y limpiaría el timer al desmontar.',
  },
  {
    id: 'rx-05',
    category: 'react',
    level: 'senior',
    kind: 'tecnica',
    prompt: 'Explicá reconciliación en React. ¿Qué optimizaciones tienen sentido y cuáles son prematuras?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Comparar árboles',
        explanation:
          'React compara el árbol nuevo con el anterior y actualiza el DOM donde hace falta. El tipo de elemento y la key guían esa comparación.',
        example: 'Cambiar un div por un span recrea el nodo.',
      },
      {
        title: 'memo, useMemo, useCallback',
        explanation:
          'Sirven cuando un hijo caro se re-renderiza por props referencialmente nuevas. No son un default para todo.',
        example: 'Memoizar una lista filtrada grande, no un string concatenado.',
      },
      {
        title: 'Medir primero',
        explanation:
          'El profiler muestra si el problema es render, estado global o una lista enorme. Optimizar a ciegas complica el código.',
        example: 'React DevTools Profiler antes de llenar el archivo de useCallback.',
      },
    ],
    sampleAnswer:
      'La reconciliación actualiza lo que cambió según tipo y keys. Memoizo solo cuando medí un costo real; primero ordeno estado y renders innecesarios.',
  },
  {
    id: 'rx-06',
    category: 'react',
    level: 'junior',
    kind: 'tecnica',
    prompt: '¿Cuál es la diferencia entre props y state? ¿Quién debería ser dueño de cada dato?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Props',
        explanation: 'Son datos de entrada. El hijo los lee y no debería mutarlos.',
        example: '<Timer seconds={90} />',
      },
      {
        title: 'State',
        explanation: 'Es memoria interna que cambia con la interacción y provoca un nuevo render.',
        example: 'const [draft, setDraft] = useState("");',
      },
      {
        title: 'Elevar estado',
        explanation:
          'Si dos hermanos necesitan el mismo dato, el dueño pasa a ser el padre común.',
        example: 'El filtro vive en la página, no en cada card.',
      },
    ],
    sampleAnswer:
      'Las props vienen de afuera y el state pertenece al componente. Si varios hijos comparten un dato, lo subo al ancestro común.',
  },
  {
    id: 'rx-07',
    category: 'react',
    level: 'semisenior',
    kind: 'tecnica',
    prompt: '¿Qué es un componente controlado? Aplicarlo a un textarea de respuesta de entrevista.',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Fuente de verdad',
        explanation:
          'En un controlado, el valor del input vive en el estado de React y el onChange lo actualiza.',
        example: '<textarea value={draft} onChange={(e) => setDraft(e.target.value)} />',
      },
      {
        title: 'Ventajas',
        explanation:
          'Podés validar, guardar borradores, resetear y sincronizar con LocalStorage desde un solo lugar.',
        example: 'Cada cambio persiste el borrador de esa pregunta.',
      },
      {
        title: 'No controlado',
        explanation:
          'Un defaultValue deja el valor en el DOM. Es más simple, pero más difícil de coordinar con el resto de la app.',
        example: 'Útil para un formulario puntual, no para un historial de prácticas.',
      },
    ],
    sampleAnswer:
      'El textarea controlado toma value del estado y actualiza en onChange. Así puedo guardar el borrador y restaurarlo al volver a la pregunta.',
  },
  {
    id: 'rx-08',
    category: 'react',
    level: 'senior',
    kind: 'razonamiento',
    prompt:
      'Tenés que armar un simulador de entrevista con timer, pregunta actual e historial. ¿Cómo partirías el estado para que no se vuelva un componente gigante?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Separar dominios',
        explanation:
          'Sesión, timer y persistencia son problemas distintos. Cada uno puede vivir en un hook o store.',
        example: 'useInterviewSession, useCountdown, useHistory.',
      },
      {
        title: 'Estado derivado',
        explanation:
          'La pregunta actual, el progreso y si se puede avanzar se calculan; no se duplican.',
        example: 'const current = questions[index];',
      },
      {
        title: 'Límites de UI',
        explanation:
          'La página orquesta; los componentes hijos muestran pregunta, editor y timer.',
        example: 'QuestionCard no sabe cómo se guarda el historial.',
      },
    ],
    sampleAnswer:
      'Separaría sesión, timer y persistencia, derivaría lo que se pueda calcular y dejaría a la página como orquestadora de componentes chicos.',
  },
];
