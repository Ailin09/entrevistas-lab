import { Question } from '../models/question.model';

export const HUMAN_QUESTIONS: Question[] = [
  {
    id: 'hu-01',
    category: 'humanas',
    level: 'junior',
    kind: 'humana',
    prompt: 'Contame de un conflicto con un compañero o compañera. ¿Qué hiciste y qué aprendiste?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Hechos, no villanos',
        explanation:
          'Describí el contexto, el desacuerdo y el impacto. Evitá ridiculizar a la otra persona.',
        example: '“Discrepábamos sobre si cortar alcance o mover la fecha”.',
      },
      {
        title: 'Tu acción',
        explanation:
          'Mostrá que escuchaste, propusiste un criterio y buscaste un acuerdo o escalaste con respeto.',
        example: 'Armamos una lista de riesgos y la llevamos a planning.',
      },
      {
        title: 'Aprendizaje',
        explanation: 'Cerrá con qué harías distinto: alinear antes, documentar supuestos, pedir feedback.',
        example: 'Ahora dejo por escrito las decisiones de alcance.',
      },
    ],
    sampleAnswer:
      'Usaría STAR: situación, tarea, acción y resultado. Mostraría escucha, una acción concreta y un aprendizaje aplicable.',
  },
  {
    id: 'hu-02',
    category: 'humanas',
    level: 'semisenior',
    kind: 'humana',
    prompt: 'Contame de un error tuyo en producción o en una entrega. ¿Cómo lo manejaste?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Responsabilidad',
        explanation:
          'Nombrar el error con claridad genera más confianza que minimizarlo o culpar al proceso.',
        example: '“Publiqué un filtro que ocultaba preguntas senior”.',
      },
      {
        title: 'Contención',
        explanation:
          'Primero se mitiga el impacto: revertir, avisar, comunicar. Después se busca la causa.',
        example: 'Rollback, aviso al equipo y fix con test.',
      },
      {
        title: 'Prevención',
        explanation: 'El cierre valioso es el cambio de sistema: test, checklist, feature flag o revisión.',
        example: 'Agregué un test del filtro y un paso de QA en el PR.',
      },
    ],
    sampleAnswer:
      'Asumiría el error, contaría cómo reduje el impacto y qué cambié para que no se repita. El foco está en la reparación y el aprendizaje.',
  },
  {
    id: 'hu-03',
    category: 'humanas',
    level: 'semisenior',
    kind: 'humana',
    prompt: '¿Cómo das feedback difícil a alguien de tu equipo?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Privado y concreto',
        explanation:
          'El feedback difícil se da en privado, sobre hechos observables y cerca del momento.',
        example: '“En el PR de ayer el timer no se limpiaba al salir”.',
      },
      {
        title: 'Impacto y pedido',
        explanation:
          'Explicá por qué importa y qué esperás la próxima vez. Evitá etiquetas sobre la persona.',
        example: '“Eso deja intervalos vivos. ¿Podemos agregar el cleanup y un test?”.',
      },
      {
        title: 'Escucha',
        explanation: 'Dejá espacio para el contexto de la otra persona. Puede haber una restricción que no viste.',
        example: 'Preguntar qué necesitaba para llegar a esa solución.',
      },
    ],
    sampleAnswer:
      'Doy feedback en privado, con un hecho, el impacto y un pedido claro. Después escucho, porque el objetivo es mejorar el trabajo juntos.',
  },
  {
    id: 'hu-04',
    category: 'humanas',
    level: 'junior',
    kind: 'humana',
    prompt: 'Tenés dos tareas urgentes y no llegás a las dos. ¿Cómo priorizás?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Criterio',
        explanation:
          'Priorizá por impacto, riesgo y dependencia, no solo por quién gritó más fuerte.',
        example: 'Un bug que bloquea el simulador pesa más que un ajuste visual.',
      },
      {
        title: 'Comunicación',
        explanation:
          'Avisá temprano qué vas a hacer y qué queda para después. El silencio genera más conflicto que un no claro.',
        example: '“Hoy cierro el timer; el historial lo retomo mañana a primera hora”.',
      },
      {
        title: 'Negociación',
        explanation: 'Si ambas son realmente críticas, pedí ayuda o recortá alcance con quien decide.',
        example: 'Entregar el flujo principal y dejar el gráfico para un segundo paso.',
      },
    ],
    sampleAnswer:
      'Compararía impacto y riesgo, comunicaría la prioridad y negociaría alcance o ayuda si las dos tareas son realmente críticas.',
  },
  {
    id: 'hu-05',
    category: 'humanas',
    level: 'senior',
    kind: 'humana',
    prompt: '¿Cómo mentoreás a alguien junior sin resolverle todo?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Preguntas antes que respuestas',
        explanation:
          'Ayudar a pensar el problema deja más aprendizaje que pegar el snippet final.',
        example: '“¿Qué estado necesita sobrevivir si recargás la página?”.',
      },
      {
        title: 'Andamiaje',
        explanation:
          'Podés partir la tarea, revisar un diseño o pair-programmear un rato, y después soltar.',
        example: 'Definimos juntos el modelo y la persona implementa el filtro.',
      },
      {
        title: 'Seguridad',
        explanation:
          'Un junior tiene que poder decir “no entendí” sin quedar expuesto. El tono importa tanto como la técnica.',
        example: 'Revisar en privado y celebrar el avance, no solo el error.',
      },
    ],
    sampleAnswer:
      'Mentoreo con preguntas, un andamiaje acotado y espacio para equivocarse. El objetivo es autonomía, no dependencia.',
  },
  {
    id: 'hu-06',
    category: 'humanas',
    level: 'semisenior',
    kind: 'humana',
    prompt: 'No estás de acuerdo con una decisión técnica del equipo. ¿Qué hacés?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Disentir con datos',
        explanation:
          'Planteá el riesgo, una alternativa y el costo. “No me gusta” no alcanza.',
        example: '“Si guardamos todo en un componente, el historial va a ser difícil de testear”.',
      },
      {
        title: 'Compromiso',
        explanation:
          'Si el equipo decide otra cosa, se puede registrar el desacuerdo y ejecutar igual con calidad.',
        example: 'Disagree and commit, con un criterio de revisión a futuro.',
      },
      {
        title: 'Cuándo escalar',
        explanation:
          'Si hay un riesgo serio de seguridad, datos o plazo, corresponde escalar con hechos, no con drama.',
        example: 'Llevar el riesgo a la persona que puede decidir el trade-off.',
      },
    ],
    sampleAnswer:
      'Explicaría el riesgo y una alternativa. Si la decisión se mantiene, me comprometo y dejo un criterio para revisarla. Escalo solo si el impacto es serio.',
  },
  {
    id: 'hu-07',
    category: 'humanas',
    level: 'senior',
    kind: 'humana',
    prompt: 'Te piden una fecha imposible. ¿Cómo lo conversás?',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Hacer visible el trabajo',
        explanation:
          'Desglosá alcance, incertidumbre y dependencias. Una fecha sin desglose es una opinión.',
        example: 'Banco, simulador, persistencia y tests no son un solo bloque.',
      },
      {
        title: 'Opciones',
        explanation:
          'Ofrecé alternativas: recortar alcance, sumar gente, mover la fecha o entregar un incremento usable.',
        example: 'Primero banco y práctica; el gráfico de progreso en la siguiente entrega.',
      },
      {
        title: 'Cuidar la relación',
        explanation:
          'El objetivo es proteger el resultado y al equipo, no ganar una discusión.',
        example: 'Acordar qué significa “listo” para esa fecha.',
      },
    ],
    sampleAnswer:
      'Haría visible el alcance, propondría opciones concretas y acordaría qué se puede entregar bien en esa fecha.',
  },
  {
    id: 'hu-08',
    category: 'humanas',
    level: 'senior',
    kind: 'humana',
    prompt: 'Contame de una vez que lideraste sin tener el título formal.',
    recommendedSeconds: 180,
    concepts: [
      {
        title: 'Iniciativa',
        explanation:
          'Liderar puede ser ordenar un problema, alinear a otras personas y sostener el seguimiento.',
        example: 'Armar el tablero de bugs y facilitar la priorización.',
      },
      {
        title: 'Influencia',
        explanation:
          'Sin autoridad formal, el liderazgo se apoya en claridad, confianza y ejemplo.',
        example: 'Escribir la propuesta, escuchar objeciones y cerrar acuerdos.',
      },
      {
        title: 'Resultado compartido',
        explanation: 'El mérito no es “yo lo hice todo”, sino que el equipo avanzó mejor.',
        example: 'El simulador salió porque cada persona tenía un dueño claro.',
      },
    ],
    sampleAnswer:
      'Contaría una situación donde ordené el problema, alineé al equipo y sostuve el seguimiento, con un resultado concreto y crédito compartido.',
  },
  {
    id: 'hu-09',
    category: 'humanas',
    level: 'junior',
    kind: 'humana',
    prompt: '¿Cómo trabajás en equipo cuando no están todas las personas en el mismo lugar?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Comunicación explícita',
        explanation:
          'En remoto hay que dejar por escrito decisiones, bloqueos y próximos pasos. Lo obvio en una oficina se pierde.',
        example: 'Cerrar la daily con dueños y fechas.',
      },
      {
        title: 'Disponibilidad',
        explanation:
          'Acordar horarios de solapamiento y canales para urgencias evita tanto el silencio como la interrupción constante.',
        example: 'Preguntas async en el chat; bloqueos en una llamada corta.',
      },
      {
        title: 'Cuidado',
        explanation: 'Preguntar cómo está la otra persona también es parte del trabajo en equipo.',
        example: 'Avisar si vas a estar offline y pedir ayuda a tiempo.',
      },
    ],
    sampleAnswer:
      'Trabajo remoto con acuerdos claros, decisiones escritas y pedidos de ayuda tempranos. La coordinación explícita reemplaza lo que en persona se da por sentado.',
  },
  {
    id: 'hu-10',
    category: 'humanas',
    level: 'semisenior',
    kind: 'humana',
    prompt: '¿Cuándo pedís ayuda y cómo lo hacés para no bloquear al equipo?',
    recommendedSeconds: 150,
    concepts: [
      {
        title: 'Tiempo de intento',
        explanation:
          'Investigar un rato acotado está bien. Quedarse trabado en silencio un día entero no.',
        example: 'Si en 30 o 40 minutos no avancé, pido una pista.',
      },
      {
        title: 'Pedido útil',
        explanation:
          'Contá qué intentaste, qué esperabas y dónde se cortó. Eso ahorra tiempo a quien ayuda.',
        example: '“Probé persistir en el servicio, el signal cambia pero LocalStorage queda vacío”.',
      },
      {
        title: 'Devolver el aprendizaje',
        explanation: 'Después de resolverlo, dejá una nota o un test para que la próxima persona no tropiece igual.',
        example: 'Documentar la clave de storage y el formato del JSON.',
      },
    ],
    sampleAnswer:
      'Pido ayuda cuando el bloqueo ya no es productivo, con contexto de lo que intenté. Después dejo el aprendizaje para el equipo.',
  },
];
