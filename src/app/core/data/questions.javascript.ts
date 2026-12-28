import { Question } from '../models/question.model';

export const JAVASCRIPT_QUESTIONS: Question[] = [
  {
    id: 'js-01',
    category: 'javascript',
    level: 'junior',
    kind: 'tecnica',
    prompt: '¿Qué diferencia hay entre var, let y const? ¿Cuándo usarías cada una?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Alcance',
        explanation:
          'var tiene alcance de función. let y const tienen alcance de bloque, así que viven solo dentro de las llaves donde se declaran.',
        example: 'if (true) { let x = 1; } // x no existe afuera del if',
      },
      {
        title: 'Reasignación',
        explanation:
          'const no permite reasignar el binding. El valor interno de un objeto o array sí puede mutar.',
        example: 'const user = { name: "Ana" }; user.name = "Luis"; // válido',
      },
      {
        title: 'Hoisting y zona muerta',
        explanation:
          'var se inicializa como undefined. let y const existen, pero no se pueden leer antes de su declaración.',
        example: 'console.log(a); let a = 1; // ReferenceError',
      },
    ],
    sampleAnswer:
      'Uso const por defecto, let cuando el valor cambia y evito var salvo código legado. Explico alcance de bloque, reasignación y la zona muerta temporal.',
  },
  {
    id: 'js-02',
    category: 'javascript',
    level: 'junior',
    kind: 'tecnica',
    prompt: 'Explicá qué es el event loop y por qué JavaScript puede ser asíncrono si es single-thread.',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Un solo hilo',
        explanation:
          'El motor ejecuta una pila de llamadas. Las tareas lentas se delegan al entorno (navegador o Node) y vuelven como callbacks.',
        example: 'setTimeout, fetch y eventos del DOM no bloquean la pila principal.',
      },
      {
        title: 'Colas',
        explanation:
          'Cuando la pila queda vacía, el event loop toma primero microtareas (promesas) y después macrotareas (timers, I/O).',
        example: 'Promise.resolve().then(...) corre antes que setTimeout(..., 0).',
      },
      {
        title: 'Consecuencia práctica',
        explanation:
          'Un bucle sincrónico largo congela la UI porque el event loop no puede pintar ni atender eventos.',
        example: 'for (let i = 0; i < 1e9; i++) {} bloquea clicks y renders.',
      },
    ],
    sampleAnswer:
      'JavaScript ejecuta una tarea a la vez. El event loop coordina la pila, las APIs del entorno y las colas de micro y macrotareas para retomar el trabajo asíncrono sin bloquear.',
  },
  {
    id: 'js-03',
    category: 'javascript',
    level: 'junior',
    kind: 'capciosa',
    prompt: '¿Qué imprime typeof null y por qué? ¿Cómo comprobarías de verdad que un valor es null?',
    recommendedSeconds: 90,
    concepts: [
      {
        title: 'Bug histórico',
        explanation:
          'typeof null devuelve "object" por un error de las primeras implementaciones que se mantuvo por compatibilidad.',
        example: 'typeof null === "object" // true',
      },
      {
        title: 'Chequeo correcto',
        explanation: 'Para null se usa igualdad estricta. Para objetos reales conviene combinar chequeos.',
        example: 'value === null; value !== null && typeof value === "object"',
      },
      {
        title: 'null vs undefined',
        explanation:
          'null es ausencia intencional. undefined suele significar que algo no se asignó o no existe.',
        example: 'let a; a === undefined; const b = null;',
      },
    ],
    sampleAnswer:
      'Imprime "object" por un bug histórico. Para detectarlo uso value === null y distingo null de undefined según si la ausencia fue intencional.',
  },
  {
    id: 'js-04',
    category: 'javascript',
    level: 'semisenior',
    kind: 'tecnica',
    prompt: '¿Qué es un closure? Contá un caso real donde te haya servido o donde haya causado un bug.',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Definición',
        explanation:
          'Un closure es una función que recuerda las variables del ámbito donde nació, aunque ese ámbito ya haya terminado.',
        example: 'function crearContador() { let n = 0; return () => ++n; }',
      },
      {
        title: 'Usos',
        explanation:
          'Sirve para encapsular estado, factories, handlers y callbacks que necesitan datos previos.',
        example: 'Un debounce guarda el timerId en el closure y lo reinicia en cada llamada.',
      },
      {
        title: 'Bug típico',
        explanation:
          'En loops con var, todos los callbacks ven el mismo valor final. Con let cada iteración tiene su propio binding.',
        example: 'for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)); // 3, 3, 3',
      },
    ],
    sampleAnswer:
      'Un closure captura variables de su entorno léxico. Lo uso para estado privado y callbacks; el bug clásico es el loop con var que comparte el mismo i.',
  },
  {
    id: 'js-05',
    category: 'javascript',
    level: 'semisenior',
    kind: 'capciosa',
    prompt: '¿Por qué [] == false es true y [] === false es false? ¿Qué regla seguirías en un equipo?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Coerción',
        explanation:
          '== convierte tipos antes de comparar. [] se convierte a "" y luego a 0; false también pasa a 0.',
        example: '[] == false // true porque 0 == 0',
      },
      {
        title: 'Igualdad estricta',
        explanation: '=== compara tipo y valor, sin conversiones implícitas.',
        example: '[] === false // false, porque array no es boolean',
      },
      {
        title: 'Regla de equipo',
        explanation:
          'Usar === salvo un caso muy justificado, como value == null para cubrir null y undefined juntos.',
        example: 'if (user == null) return; // null o undefined',
      },
    ],
    sampleAnswer:
      '== aplica coerción y termina comparando 0 con 0. === no convierte. En el equipo usaría === y documentaría la excepción de == null si se acepta.',
  },
  {
    id: 'js-06',
    category: 'javascript',
    level: 'semisenior',
    kind: 'tecnica',
    prompt: 'Compará promesas y async/await. ¿Qué errores se te pueden escapar con cada uno?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Misma base',
        explanation:
          'async/await es azúcar sobre promesas. Una función async siempre devuelve una Promise.',
        example: 'async function load() { return 1; } // Promise.resolve(1)',
      },
      {
        title: 'Errores',
        explanation:
          'Con then hay que devolver o encadenar el catch. Con await, el error se captura con try/catch, pero un await olvidado deja una promesa suelta.',
        example: 'save(); // si save es async, el rechazo puede quedar sin manejar',
      },
      {
        title: 'Paralelismo',
        explanation:
          'Varios await seguidos serializan trabajo independiente. Promise.all corre en paralelo.',
        example: 'const [a, b] = await Promise.all([fetchA(), fetchB()]);',
      },
    ],
    sampleAnswer:
      'Ambos modelan el mismo flujo asíncrono. Cuido rechazos no manejados, no olvido await y uso Promise.all cuando las tareas no dependen entre sí.',
  },
  {
    id: 'js-07',
    category: 'javascript',
    level: 'senior',
    kind: 'razonamiento',
    prompt:
      'Tenés que buscar mientras la persona escribe. ¿Elegís debounce o throttle? ¿Cómo lo implementarías y qué cuidarías?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Debounce',
        explanation:
          'Espera a que pase un silencio. Ideal para search-as-you-type porque dispara cuando la persona deja de tipear.',
        example: '300 ms después de la última tecla se llama a la API.',
      },
      {
        title: 'Throttle',
        explanation:
          'Limita la frecuencia. Sirve para scroll o resize, donde querés actualizaciones periódicas.',
        example: 'Como máximo un handler cada 100 ms durante el scroll.',
      },
      {
        title: 'Detalles de implementación',
        explanation:
          'Cancelar al destruir el componente, ignorar respuestas viejas y no perder el último valor.',
        example: 'AbortController + un requestId para descartar resultados fuera de orden.',
      },
    ],
    sampleAnswer:
      'Para búsqueda uso debounce. Cancelo timers y requests anteriores, descarto respuestas viejas y limpio al desmontar para no actualizar una vista que ya no existe.',
  },
  {
    id: 'js-08',
    category: 'javascript',
    level: 'senior',
    kind: 'tecnica',
    prompt: 'Explicá cómo se determina this en JavaScript. ¿Qué cambia con arrow functions?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Reglas de this',
        explanation:
          'Depende de cómo se llama la función: método, call/apply/bind, new, o llamada suelta (undefined en strict mode).',
        example: 'obj.saludar() vs const fn = obj.saludar; fn();',
      },
      {
        title: 'Arrow functions',
        explanation:
          'No tienen this propio: lo toman del ámbito léxico. No sirven como métodos si necesitás el objeto receptor, ni como constructores.',
        example: 'const obj = { n: 1, get: () => this.n }; // this no es obj',
      },
      {
        title: 'Caso de UI',
        explanation:
          'En callbacks de clases o listeners, perder this es un bug frecuente. bind o arrow en el campo de clase lo evitan.',
        example: 'button.addEventListener("click", this.onClick.bind(this));',
      },
    ],
    sampleAnswer:
      'this se define en la llamada, no en la declaración, salvo arrows que heredan el this léxico. Elijo una u otra según si necesito el receptor dinámico.',
  },
  {
    id: 'js-09',
    category: 'javascript',
    level: 'junior',
    kind: 'razonamiento',
    prompt:
      'Un compañero copia un array con const copia = original y después hace copia.push(1). El original también cambia. ¿Por qué y cómo lo evitarías?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Referencias',
        explanation:
          'Los arrays y objetos se asignan por referencia. Las dos variables apuntan al mismo valor en memoria.',
        example: 'const copia = original; copia === original // true',
      },
      {
        title: 'Copia superficial',
        explanation: 'spread o slice crean un array nuevo, pero los objetos internos siguen compartidos.',
        example: 'const copia = [...original];',
      },
      {
        title: 'Copia profunda',
        explanation:
          'Si hay objetos anidados y vas a mutarlos, necesitás structuredClone o una copia explícita por nivel.',
        example: 'const copia = structuredClone(original);',
      },
    ],
    sampleAnswer:
      'La asignación no copia el array. Haría una copia superficial o profunda según la anidación, y preferiría actualizar de forma inmutable.',
  },
  {
    id: 'js-10',
    category: 'javascript',
    level: 'senior',
    kind: 'capciosa',
    prompt:
      '¿Qué se imprime?\nconsole.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Orden de ejecución',
        explanation: 'Primero corre el código sincrónico: A y D. Después las microtareas y al final las macrotareas.',
        example: 'Salida: A, D, C, B',
      },
      {
        title: 'Micro vs macro',
        explanation:
          'then de una promesa ya resuelta entra a la cola de microtareas. setTimeout entra a macrotareas, aunque el delay sea 0.',
        example: 'La cola de microtareas se vacía antes del próximo timer.',
      },
      {
        title: 'Por qué importa',
        explanation:
          'Este orden explica bugs de UI donde un estado se lee antes de que una promesa actualice datos.',
        example: 'Actualizar el DOM después de await, no asumiendo que setTimeout(0) corre primero.',
      },
    ],
    sampleAnswer:
      'Se imprime A, D, C, B. El código sincrónico va primero, luego la microtarea de la promesa y después el timer.',
  },
];
