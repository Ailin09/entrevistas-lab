# EntrevistaLab

Tu próxima entrevista empieza acá.

Aplicación para practicar entrevistas laborales de tecnología, en español. Incluye banco de preguntas, simulador, temporizador, respuestas guardadas e historial local.

## Funcionalidades

- Banco de JavaScript, TypeScript, Angular, React, CSS, arquitectura y preguntas humanas
- Niveles Junior, Semi Senior y Senior
- Preguntas técnicas, capciosas, de razonamiento y humanas
- Simulador con preguntas aleatorias
- Modo entrevista: una pregunta a la vez, sin pistas
- Temporizador por pregunta
- Espacio para escribir y guardar respuestas
- Guía posterior con conceptos, ejemplos y una respuesta de referencia
- Historial y progreso persistidos en LocalStorage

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
