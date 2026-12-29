# EntrevistaLab

Tu próxima entrevista empieza acá.

Aplicación para practicar entrevistas laborales de tecnología, en español. Incluye banco de preguntas, simulador, temporizador, respuestas guardadas e historial local.

## Funcionalidades

- Banco de JavaScript, TypeScript, Angular, React, CSS, arquitectura y preguntas humanas
- Niveles Junior, Semi Senior y Senior
- Preguntas técnicas, capciosas, de razonamiento y humanas
- Simulador con preguntas aleatorias
- Modo entrevista: una pregunta a la vez, sin pistas
- La entrevistadora presenta la pregunta y después queda en silencio mientras respondés
- Evaluación automática según los conceptos de tu respuesta, más autoevaluación
- Temporizador por pregunta
- Espacio para escribir, dictar con el micrófono y guardar respuestas
- Guía posterior con conceptos, ejemplos y una respuesta de referencia
- Temas claro, oscuro, selva y mar
- Música de ambiente: lluvia, mar o bosque
- Historial y progreso persistidos en LocalStorage
- Mérito y rangos: cada evaluación y cada sesión cerrada suma puntos

## Stack

- Angular 21
- Standalone Components
- Signals
- TypeScript strict
- SCSS
- Vitest

## Cómo correrla

```bash
npm install
npm start
```

Abrí `http://localhost:4200`.

## Tests y build

```bash
npm test -- --no-watch --no-progress
npm run build
```

No hay backend. El progreso vive en el navegador.
