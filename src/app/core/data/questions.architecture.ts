import { Question } from '../models/question.model';

export const ARCHITECTURE_QUESTIONS: Question[] = [
  {
    id: 'ar-01',
    category: 'arquitectura',
    level: 'junior',
    kind: 'tecnica',
    prompt: '¿Qué significa separar responsabilidades en el frontend? Dame un ejemplo concreto.',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Capas simples',
        explanation:
          'La vista muestra, el estado orquesta y el acceso a datos persiste o pide información. Mezclar todo en un componente lo vuelve frágil.',
        example: 'La página de historial lee un store; el store usa un StorageService.',
      },
      {
        title: 'Componentes presentacionales',
        explanation:
          'Una card recibe una pregunta y emite “empezar”. No sabe de rutas ni de LocalStorage.',
        example: 'QuestionCard con input y output.',
      },
      {
        title: 'Beneficio',
        explanation: 'Podés testear el filtro sin montar toda la pantalla y cambiar la persistencia sin reescribir la UI.',
        example: 'Hoy LocalStorage, mañana una API, misma vista.',
      },
    ],
    sampleAnswer:
      'Separar responsabilidades es dejar que cada pieza tenga un motivo de cambio. La UI muestra, el store decide y el storage persiste.',
  },
  {
    id: 'ar-02',
    category: 'arquitectura',
    level: 'semisenior',
    kind: 'tecnica',
    prompt: '¿Cuándo el estado debería ser local y cuándo global?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Local primero',
        explanation:
          'Si solo una pantalla usa el dato, como el texto de un textarea o un menú abierto, dejalo local.',
        example: 'draft de la respuesta actual.',
      },
      {
        title: 'Global con criterio',
        explanation:
          'Subí el estado cuando varias rutas lo necesitan o cuando tiene que sobrevivir a la navegación.',
        example: 'Historial de prácticas, perfil y sesión activa.',
      },
      {
        title: 'Costo',
        explanation:
          'Un store global para todo genera acoplamiento y renders difíciles de seguir. Global no significa mejor.',
        example: 'El hover de un botón no va a un store de aplicación.',
      },
    ],
    sampleAnswer:
      'Empiezo local y globalizo solo lo compartido o persistente. El criterio es el alcance del dato, no la herramienta de moda.',
  },
  {
    id: 'ar-03',
    category: 'arquitectura',
    level: 'senior',
    kind: 'tecnica',
    prompt: 'Explicá puertos y adaptadores aplicado a una app frontend.',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Puerto',
        explanation:
          'El dominio habla con una interfaz: guardar sesión, leer preguntas. No conoce LocalStorage ni HTTP.',
        example: 'interface SessionRepository { save(session: PracticeSession): void }',
      },
      {
        title: 'Adaptador',
        explanation:
          'Una implementación concreta cumple el puerto. Hoy puede ser LocalStorage; mañana, una API.',
        example: 'class LocalStorageSessionRepository implements SessionRepository',
      },
      {
        title: 'Valor real',
        explanation:
          'Sirve cuando hay más de un origen de datos o cuando querés testear el dominio con un fake. No hace falta en cada botón.',
        example: 'Un InMemorySessionRepository en los tests.',
      },
    ],
    sampleAnswer:
      'El dominio depende de puertos y los adaptadores hablan con LocalStorage o HTTP. Lo usaría en persistencia y APIs, no como ceremonia para cada componente.',
  },
  {
    id: 'ar-04',
    category: 'arquitectura',
    level: 'semisenior',
    kind: 'razonamiento',
    prompt:
      'La app hoy no tiene backend. ¿Qué dejarías preparado para agregarlo después sin reescribir las pantallas?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Frontera de datos',
        explanation:
          'Las páginas piden preguntas e historial a servicios, no a archivos o LocalStorage directo.',
        example: 'QuestionCatalog.getAll() hoy lee un array local.',
      },
      {
        title: 'Modelos estables',
        explanation:
          'Los tipos de dominio no deberían copiar la forma accidental del storage o de un DTO futuro.',
        example: 'Question y PracticeSession como contratos de UI.',
      },
      {
        title: 'Asincronía',
        explanation:
          'Aunque hoy sea sincrónico, conviene que la UI tolere carga y error para cuando exista red.',
        example: 'Estados loading, empty y error en el banco.',
      },
    ],
    sampleAnswer:
      'Dejaría servicios como frontera, modelos de dominio estables y estados de carga. Así el backend entra por el adaptador, no por cada componente.',
  },
  {
    id: 'ar-05',
    category: 'arquitectura',
    level: 'senior',
    kind: 'razonamiento',
    prompt: '¿Cuándo un microfrontend ayuda y cuándo es sobreingeniería?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Cuándo suma',
        explanation:
          'Equipos grandes, deploys independientes y dominios con ciclos de vida distintos pueden justificarlo.',
        example: 'Checkout y catálogo con equipos y releases separados.',
      },
      {
        title: 'Costo',
        explanation:
          'Aparecen duplicación, contratos de integración, performance y una UX más difícil de unificar.',
        example: 'Dos design systems y dos routers en la misma página.',
      },
      {
        title: 'Alternativa',
        explanation:
          'Un monolito modular con lazy loading y límites claros suele alcanzar para un producto chico o mediano.',
        example: 'Features Angular lazy sin partir el runtime.',
      },
    ],
    sampleAnswer:
      'Un microfrontend se justifica por organización y deploys independientes. Para un producto chico prefiero un monolito modular bien partido.',
  },
  {
    id: 'ar-06',
    category: 'arquitectura',
    level: 'junior',
    kind: 'tecnica',
    prompt: '¿Qué es un componente presentacional y por qué conviene distinguirlo de un contenedor?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Presentacional',
        explanation: 'Recibe datos, pinta y emite eventos. Casi no tiene lógica de negocio.',
        example: 'Un botón Start que emite click.',
      },
      {
        title: 'Contenedor',
        explanation:
          'Lee el store, decide la navegación y arma los datos que el presentacional necesita.',
        example: 'La página del banco filtra y pasa la lista.',
      },
      {
        title: 'Beneficio',
        explanation: 'Los presentacionales se reutilizan y se testean con inputs simples.',
        example: 'La misma card sirve en el banco y en el historial.',
      },
    ],
    sampleAnswer:
      'El presentacional muestra y emite; el contenedor orquesta datos y navegación. Esa separación baja el acoplamiento.',
  },
  {
    id: 'ar-07',
    category: 'arquitectura',
    level: 'senior',
    kind: 'tecnica',
    prompt: '¿Qué estrategias de cache usarías en el frontend y qué invalidación cuidarías?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Qué cachear',
        explanation:
          'Datos estables, como el banco de preguntas, pueden vivir en memoria o LocalStorage. Datos de sesión cambian más seguido.',
        example: 'Catálogo versionado por fecha o hash.',
      },
      {
        title: 'Invalidación',
        explanation:
          'El cache sin política de vencimiento muestra información vieja. Hay que definir cuándo se refresca.',
        example: 'Al cambiar de versión de la app, descartar el catálogo anterior.',
      },
      {
        title: 'Fuente de verdad',
        explanation:
          'El cache acelera; no reemplaza la fuente. Si hay backend, la UI tiene que poder reconciliar.',
        example: 'Mostrar el historial local y sincronizar cuando vuelva la red.',
      },
    ],
    sampleAnswer:
      'Cachearía lo estable, versionaría la clave y definiría invalidación. El cache mejora velocidad; la fuente de verdad sigue siendo otra.',
  },
  {
    id: 'ar-08',
    category: 'arquitectura',
    level: 'semisenior',
    kind: 'tecnica',
    prompt: '¿Cómo organizarías carpetas en una SPA mediana para que un feature nuevo no ensucie todo?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Por feature',
        explanation:
          'Agrupar página, componentes y estado de un flujo junto reduce saltos entre carpetas técnicas gigantes.',
        example: 'features/simulator, features/history, core/storage.',
      },
      {
        title: 'Core compartido',
        explanation:
          'Lo transversal, como modelos, storage y layout, vive en core o shared. No cada feature inventa su LocalStorage.',
        example: 'StorageService único.',
      },
      {
        title: 'Límites',
        explanation:
          'Un feature no debería importar la página interna de otro. Si necesitan hablar, pasan por un servicio o una ruta.',
        example: 'El historial lee sesiones del store, no del componente del simulador.',
      },
    ],
    sampleAnswer:
      'Organizaría por feature, dejaría core para lo transversal y evitaría imports cruzados entre pantallas. Así un cambio queda contenido.',
  },
];
