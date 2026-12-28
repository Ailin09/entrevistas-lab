import { Question } from '../models/question.model';

export const ANGULAR_QUESTIONS: Question[] = [
  {
    id: 'ng-01',
    category: 'angular',
    level: 'junior',
    kind: 'tecnica',
    prompt: '¿Qué es un standalone component y qué ventaja tiene frente a declarar todo en NgModules?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Imports locales',
        explanation:
          'Un componente standalone declara en su propio imports lo que usa el template: otros componentes, pipes o directivas.',
        example: '@Component({ standalone: true, imports: [RouterLink] })',
      },
      {
        title: 'Menos ceremonia',
        explanation:
          'Ya no hace falta un módulo por feature solo para exportar componentes. El árbol de dependencias queda más explícito.',
        example: 'Una ruta lazy puede cargar el componente directamente con loadComponent.',
      },
      {
        title: 'Migración',
        explanation:
          'Los NgModules siguen existiendo para interoperar, pero los proyectos nuevos arrancan standalone.',
        example: 'bootstrapApplication(App, appConfig)',
      },
    ],
    sampleAnswer:
      'Un standalone component declara sus propias dependencias. Eso simplifica el lazy loading y hace más visible qué usa cada vista.',
  },
  {
    id: 'ng-02',
    category: 'angular',
    level: 'junior',
    kind: 'tecnica',
    prompt: '¿Qué es un signal en Angular y en qué se diferencia de una variable común en el template?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Valor reactivo',
        explanation:
          'Un signal guarda un valor y notifica a quien lo leyó cuando cambia. En el template se lee invocándolo.',
        example: 'count = signal(0); // {{ count() }}',
      },
      {
        title: 'Actualización',
        explanation: 'Se cambia con set o update. computed deriva estado y effect sincroniza con APIs externas.',
        example: 'count.update((n) => n + 1);',
      },
      {
        title: 'Zoneless',
        explanation:
          'En Angular moderno, leer signals en el template es una de las formas en que el framework sabe que tiene que actualizar la vista.',
        example: 'Si mutás un campo común fuera de un evento, la vista puede no refrescarse.',
      },
    ],
    sampleAnswer:
      'Un signal es estado reactivo. El template lo lee como función y Angular actualiza solo lo que depende de ese valor.',
  },
  {
    id: 'ng-03',
    category: 'angular',
    level: 'semisenior',
    kind: 'tecnica',
    prompt: 'Explicá la inyección de dependencias en Angular. ¿Qué implica providedIn: "root"?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Inversión de control',
        explanation:
          'La clase pide colaboradores con inject() o el constructor. Angular los crea y reutiliza según el provider.',
        example: 'private readonly store = inject(PracticeStore);',
      },
      {
        title: 'providedIn root',
        explanation:
          'El servicio queda disponible en toda la app y suele ser un singleton tree-shakeable.',
        example: '@Injectable({ providedIn: "root" })',
      },
      {
        title: 'Alcance',
        explanation:
          'También podés proveer un servicio en una ruta o componente si necesitás una instancia por pantalla.',
        example: 'providers: [WizardStore] en el componente del flujo.',
      },
    ],
    sampleAnswer:
      'DI desacopla creación y uso. providedIn root registra un singleton de aplicación; para estado de una sola pantalla prefiero un provider local.',
  },
  {
    id: 'ng-04',
    category: 'angular',
    level: 'semisenior',
    kind: 'capciosa',
    prompt: '¿Por qué no conviene pedir datos HTTP en el constructor? ¿Dónde lo harías y por qué?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Constructor liviano',
        explanation:
          'El constructor debería inyectar y asignar. Pedir datos ahí mezcla creación con efectos secundarios y complica el testing.',
        example: 'Evitar this.api.load() dentro del constructor.',
      },
      {
        title: 'Ciclo de vida o inicialización',
        explanation:
          'ngOnInit, un resolver, un resource o una acción explícita de la UI son lugares más claros.',
        example: 'ngOnInit() { this.store.loadBank(); }',
      },
      {
        title: 'Inputs',
        explanation:
          'Si la carga depende de un input, el constructor todavía no tiene ese valor resuelto de forma confiable.',
        example: 'Reaccionar al id de la ruta en ngOnInit o con un input signal.',
      },
    ],
    sampleAnswer:
      'El constructor no es el lugar para HTTP. Cargo datos en ngOnInit, en la ruta o con un resource, cuando ya existen inputs y el componente está listo.',
  },
  {
    id: 'ng-05',
    category: 'angular',
    level: 'senior',
    kind: 'tecnica',
    prompt: '¿Qué cambia con change detection zoneless? ¿Qué errores aparecen si seguís pensando en Zone.js?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Sin parcheo global',
        explanation:
          'Angular ya no depende de Zone.js para enterarse de cada setTimeout o Promise. Necesita una notificación explícita.',
        example: 'Actualizar un signal, un input, un evento del template o markForCheck.',
      },
      {
        title: 'Bug típico',
        explanation:
          'Asignar this.title = "Hola" dentro de un setTimeout puede no refrescar la vista si el template no lee un signal.',
        example: 'title = signal("Hola"); setTimeout(() => this.title.set("Listo"));',
      },
      {
        title: 'OnPush',
        explanation:
          'OnPush y signals encajan bien: la vista se actualiza cuando cambian las dependencias reactivas.',
        example: 'Componentes que leen signals en el template se marcan solos.',
      },
    ],
    sampleAnswer:
      'Zoneless exige estado reactivo o notificaciones explícitas. El error común es mutar campos planos en callbacks asíncronos y esperar que la vista se entere sola.',
  },
  {
    id: 'ng-06',
    category: 'angular',
    level: 'senior',
    kind: 'razonamiento',
    prompt:
      '¿Cuándo usarías signals y cuándo RxJS en una app Angular actual? Dame un criterio, no una moda.',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Signals para estado de UI',
        explanation:
          'Signals brillan en estado sincrónico: filtros, selección, flags, datos ya cargados.',
        example: 'selectedCategory = signal<CategoryId | "all">("all");',
      },
      {
        title: 'RxJS para eventos en el tiempo',
        explanation:
          'Streams siguen siendo fuertes para debounce, cancelación, websockets y combinación de eventos.',
        example: 'search$.pipe(debounceTime(300), switchMap(query => api.search(query)))',
      },
      {
        title: 'Puente',
        explanation:
          'toSignal y toObservable permiten cruzar ambos mundos sin reescribir todo.',
        example: 'readonly results = toSignal(this.results$, { initialValue: [] });',
      },
    ],
    sampleAnswer:
      'Uso signals para estado de pantalla y RxJS cuando el problema es un flujo temporal con cancelación. Los combino con toSignal cuando la vista solo necesita el último valor.',
  },
  {
    id: 'ng-07',
    category: 'angular',
    level: 'semisenior',
    kind: 'tecnica',
    prompt: '¿Para qué sirven los guards y los resolvers? ¿Qué no deberían hacer?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Guards',
        explanation:
          'Deciden si una navegación puede activarse, desactivarse o cargar una ruta hija.',
        example: 'canActivate: [authGuard] redirige si no hay sesión.',
      },
      {
        title: 'Resolvers',
        explanation:
          'Precargan datos antes de mostrar la ruta, útiles cuando la pantalla no tiene sentido vacía.',
        example: 'resolve: { question: questionResolver }',
      },
      {
        title: 'Límites',
        explanation:
          'Un guard no es el lugar para lógica de negocio pesada ni para esconder una autorización que el backend igual debe validar.',
        example: 'El guard mejora UX; la API sigue siendo la fuente de verdad.',
      },
    ],
    sampleAnswer:
      'Los guards controlan el acceso a la navegación y los resolvers preparan datos. No reemplazan la autorización del servidor ni deberían convertirse en servicios de dominio.',
  },
  {
    id: 'ng-08',
    category: 'angular',
    level: 'junior',
    kind: 'tecnica',
    prompt: 'Explicá input() y output() en componentes standalone modernos.',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Entrada',
        explanation:
          'input() declara un dato que el padre pasa. Puede ser required y se lee como signal.',
        example: 'question = input.required<Question>(); // this.question()',
      },
      {
        title: 'Salida',
        explanation:
          'output() emite eventos hacia el padre sin acoplar al hijo con un servicio global.',
        example: 'saved = output<string>(); this.saved.emit(text);',
      },
      {
        title: 'Contrato',
        explanation:
          'Un componente presentacional recibe datos y emite intenciones. El contenedor decide qué hacer.',
        example: 'La card emite start; la página navega al simulador.',
      },
    ],
    sampleAnswer:
      'input() recibe datos reactivos desde el padre y output() comunica eventos. Así el componente queda reutilizable y fácil de testear.',
  },
  {
    id: 'ng-09',
    category: 'angular',
    level: 'senior',
    kind: 'tecnica',
    prompt: '¿Cómo organizarías el estado de una SPA Angular sin backend, persistido en LocalStorage?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Una fuente de verdad',
        explanation:
          'Un store con signals lee y escribe un único documento de estado. Las pantallas no tocan LocalStorage directo.',
        example: 'PracticeStore.saveAnswer() actualiza el signal y persiste.',
      },
      {
        title: 'Versionado',
        explanation:
          'La clave incluye versión para poder migrar o descartar datos viejos sin romper la app.',
        example: 'entrevistas-lab:v1',
      },
      {
        title: 'Fallos',
        explanation:
          'JSON inválido, cuota llena o modo privado no pueden tumbar la UI. Hay que degradar a memoria.',
        example: 'try/catch alrededor de getItem y setItem.',
      },
    ],
    sampleAnswer:
      'Centralizaría el estado en un servicio con signals, persistiría un snapshot versionado y trataría LocalStorage como un detalle falible, no como la API de cada componente.',
  },
  {
    id: 'ng-10',
    category: 'angular',
    level: 'semisenior',
    kind: 'razonamiento',
    prompt:
      'Una lista de preguntas se filtra por categoría, nivel y texto. ¿Cómo evitarías recalcular de más y mantener el código legible?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Estado mínimo',
        explanation:
          'Guardá solo los filtros. La lista visible es un computed derivado, no otro array que hay que sincronizar a mano.',
        example: 'filtered = computed(() => questions.filter(...))',
      },
      {
        title: 'Funciones puras',
        explanation:
          'El predicado de filtro vive fuera del componente para poder testearlo sin TestBed.',
        example: 'filterQuestions(questions, criteria)',
      },
      {
        title: 'UX',
        explanation:
          'Mostrá un estado vacío claro y no pierdas el texto de búsqueda al cambiar de categoría.',
        example: '“No hay preguntas con esos filtros”.',
      },
    ],
    sampleAnswer:
      'Dejaría los filtros en signals y la lista en un computed. El filtrado sería una función pura testeable y la UI mostraría un vacío explícito.',
  },
];
