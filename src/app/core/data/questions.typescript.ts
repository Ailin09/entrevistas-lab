import { Question } from '../models/question.model';

export const TYPESCRIPT_QUESTIONS: Question[] = [
  {
    id: 'ts-01',
    category: 'typescript',
    level: 'junior',
    kind: 'tecnica',
    prompt: '¿Cuándo usarías interface y cuándo type? ¿Hay diferencias reales hoy?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Similitudes',
        explanation:
          'Ambos describen la forma de un objeto. En muchos casos son intercambiables para props o modelos simples.',
        example: 'interface User { id: string } vs type User = { id: string }',
      },
      {
        title: 'Diferencias útiles',
        explanation:
          'interface se puede extender y fusionar por declaration merging. type puede unir, intersectar y aliasar primitivos o tuplas.',
        example: 'type Id = string | number; type Result = Ok | Err;',
      },
      {
        title: 'Criterio de equipo',
        explanation:
          'Elegí una convención y sostenela. Lo importante es el modelo, no la palabra clave.',
        example: 'interfaces para contratos públicos y types para uniones.',
      },
    ],
    sampleAnswer:
      'Uso interface para contratos de objetos que pueden extenderse y type para uniones, aliases y composiciones. Mantengo una convención clara en el equipo.',
  },
  {
    id: 'ts-02',
    category: 'typescript',
    level: 'junior',
    kind: 'tecnica',
    prompt: '¿Qué diferencia hay entre any y unknown? ¿Por qué unknown es más seguro?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'any apaga el chequeo',
        explanation: 'Con any podés llamar cualquier propiedad o método y TypeScript no te frena.',
        example: 'const data: any = fetchAlgo(); data.foo.bar();',
      },
      {
        title: 'unknown exige narrowing',
        explanation:
          'unknown acepta cualquier valor, pero no podés usarlo hasta demostrar su forma.',
        example: 'if (typeof value === "string") value.toUpperCase();',
      },
      {
        title: 'Dónde aparece',
        explanation:
          'JSON.parse, errores en catch y respuestas externas deberían entrar como unknown.',
        example: 'catch (error: unknown) { if (error instanceof Error) ... }',
      },
    ],
    sampleAnswer:
      'any desactiva el tipado. unknown obliga a validar antes de usar el valor, así que es la opción correcta para datos que vienen de afuera.',
  },
  {
    id: 'ts-03',
    category: 'typescript',
    level: 'semisenior',
    kind: 'tecnica',
    prompt: 'Explicá generics con un ejemplo de una función o un componente reutilizable.',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Parámetro de tipo',
        explanation:
          'Un generic conserva la relación entre entrada y salida en lugar de caer a any o a un tipo demasiado amplio.',
        example: 'function first<T>(items: T[]): T | undefined { return items[0]; }',
      },
      {
        title: 'Restricciones',
        explanation: 'extends limita qué tipos se aceptan sin perder información específica.',
        example: 'function byId<T extends { id: string }>(items: T[], id: string): T | undefined',
      },
      {
        title: 'Inferencia',
        explanation:
          'TypeScript suele inferir T desde el argumento. Anotar de más a veces empeora la inferencia.',
        example: 'first([1, 2, 3]) infiere number.',
      },
    ],
    sampleAnswer:
      'Un generic parametriza el tipo para reutilizar lógica sin perder información. Lo mostraría con una función first o un repositorio tipado y mencionaría constraints.',
  },
  {
    id: 'ts-04',
    category: 'typescript',
    level: 'semisenior',
    kind: 'capciosa',
    prompt: '¿Qué problemas tienen los enum de TypeScript? ¿Qué alternativa usarías?',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Costo y runtime',
        explanation:
          'Los enum numéricos y de string generan código JavaScript. No son solo un tipo que desaparece al compilar.',
        example: 'enum Level { Junior } termina como un objeto en el bundle.',
      },
      {
        title: 'Rarezas',
        explanation:
          'Los enum numéricos permiten reverse mapping y a veces aceptan números fuera del conjunto.',
        example: 'Level[0] puede devolver el nombre del miembro.',
      },
      {
        title: 'Alternativa',
        explanation:
          'Una unión de literales más un objeto as const suele ser más simple y tree-shakeable.',
        example: 'const LEVELS = ["junior", "senior"] as const; type Level = typeof LEVELS[number];',
      },
    ],
    sampleAnswer:
      'Los enum generan runtime y tienen rarezas. Prefiero uniones de literales y objetos as const, salvo que el equipo ya tenga una convención con enum.',
  },
  {
    id: 'ts-05',
    category: 'typescript',
    level: 'senior',
    kind: 'tecnica',
    prompt: '¿Qué utility types usás seguido y qué problema resuelve cada uno?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Transformar modelos',
        explanation:
          'Partial, Required, Pick y Omit adaptan un modelo sin duplicar campos a mano.',
        example: 'type UserPatch = Partial<Pick<User, "name" | "email">>;',
      },
      {
        title: 'Derivar desde valores',
        explanation:
          'ReturnType, Parameters y Awaited evitan repetir firmas que ya existen.',
        example: 'type User = Awaited<ReturnType<typeof fetchUser>>;',
      },
      {
        title: 'Cuidado',
        explanation:
          'Un utility mal usado puede ocultar un modelo de dominio. A veces conviene un tipo explícito con nombre de negocio.',
        example: 'InterviewDraft es más claro que Partial<Interview>.',
      },
    ],
    sampleAnswer:
      'Uso Partial, Pick, Omit, Record y Awaited para derivar tipos. Si el resultado representa un concepto del dominio, le doy un nombre propio.',
  },
  {
    id: 'ts-06',
    category: 'typescript',
    level: 'senior',
    kind: 'razonamiento',
    prompt:
      'Recibís un valor que puede ser un string, un error o un objeto con data. ¿Cómo diseñarías el narrowing para que el compilador y el runtime estén de acuerdo?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Unión discriminada',
        explanation:
          'Un campo literal como status o kind permite que TypeScript estreche el tipo en cada rama.',
        example: 'type Result = { ok: true; data: User } | { ok: false; error: string };',
      },
      {
        title: 'Type guards',
        explanation:
          'Una función isX(value: unknown): value is X centraliza la validación de runtime.',
        example: 'function isUser(value: unknown): value is User { ... }',
      },
      {
        title: 'No mentirle al compilador',
        explanation:
          'Un as User sin validar silencia el error y lo traslada a producción.',
        example: 'Evitar JSON.parse(raw) as User sin chequear la forma.',
      },
    ],
    sampleAnswer:
      'Modelaría una unión discriminada y validaría en runtime con type guards. El narrowing tiene que nacer de chequeos reales, no de aserciones.',
  },
  {
    id: 'ts-07',
    category: 'typescript',
    level: 'semisenior',
    kind: 'tecnica',
    prompt: '¿Qué significa que TypeScript use tipado estructural? Dame un ejemplo donde sorprenda.',
    recommendedSeconds: 120,
    concepts: [
      {
        title: 'Compatibilidad por forma',
        explanation:
          'Dos tipos son compatibles si tienen las propiedades necesarias, aunque se hayan declarado por separado.',
        example: 'Un { id: string; name: string } sirve donde se pide { id: string }.',
      },
      {
        title: 'Excess property check',
        explanation:
          'Los literales de objeto sí se revisan con más rigor para detectar campos de más.',
        example: 'const user: User = { id: "1", nmae: "Ana" }; // error por typo',
      },
      {
        title: 'Sorpresa',
        explanation:
          'Pasar una variable intermedia puede evitar el chequeo de propiedades extra y colar un objeto más ancho.',
        example: 'const raw = { id: "1", extra: true }; const user: User = raw; // puede pasar',
      },
    ],
    sampleAnswer:
      'TypeScript compara formas, no nombres de tipos. Eso da flexibilidad y también deja pasar objetos más anchos si no son literales frescos.',
  },
  {
    id: 'ts-08',
    category: 'typescript',
    level: 'senior',
    kind: 'razonamiento',
    prompt:
      'Diseñá el tipo de una pregunta de entrevista que puede estar sin responder, respondida o revisada. ¿Cómo evitarías estados imposibles?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Estados explícitos',
        explanation:
          'Una unión discriminada hace imposible tener score sin respuesta o feedback sin revisión.',
        example:
          'type Attempt = { status: "empty" } | { status: "answered"; text: string } | { status: "reviewed"; text: string; score: number };',
      },
      {
        title: 'Transiciones',
        explanation:
          'Las funciones de dominio reciben un estado y devuelven el siguiente, en lugar de mutar flags sueltos.',
        example: 'review(attempt: Answered, score: number): Reviewed',
      },
      {
        title: 'UI alineada',
        explanation:
          'La vista hace switch sobre status y TypeScript avisa si falta contemplar un caso.',
        example: 'switch (attempt.status) { case "empty": ... }',
      },
    ],
    sampleAnswer:
      'Usaría una unión discriminada por status y funciones que solo aceptan el estado válido para cada transición. Así el tipo impide combinaciones imposibles.',
  },
];
