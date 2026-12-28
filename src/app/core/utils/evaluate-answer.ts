import { AnswerEvaluation } from '../models/practice.model';
import { Question } from '../models/question.model';

const STOPWORDS = new Set([
  'para',
  'como',
  'cuando',
  'donde',
  'porque',
  'sobre',
  'entre',
  'desde',
  'hasta',
  'tiene',
  'tienen',
  'puede',
  'pueden',
  'hacer',
  'hace',
  'esta',
  'este',
  'esto',
  'estos',
  'estas',
  'tambien',
  'despues',
  'antes',
  'cada',
  'todo',
  'toda',
  'todos',
  'solo',
  'mas',
  'muy',
  'con',
  'los',
  'las',
  'del',
  'una',
  'uno',
  'que',
  'por',
  'sus',
  'the',
  'and',
]);

export function evaluateAnswer(question: Question, answer: string): AnswerEvaluation {
  const text = normalize(answer);
  if (!text) {
    return {
      score: 1,
      summary: 'No hay una respuesta para evaluar. Probá explicar la idea principal con tus palabras.',
      covered: [],
      missing: question.concepts.map((concept) => concept.title),
    };
  }

  const covered: string[] = [];
  const missing: string[] = [];

  for (const concept of question.concepts) {
    if (coversConcept(text, `${concept.title} ${concept.explanation} ${concept.example}`)) {
      covered.push(concept.title);
    } else {
      missing.push(concept.title);
    }
  }

  const coverage = covered.length / Math.max(question.concepts.length, 1);
  const lengthBonus = text.split(/\s+/).length >= 40 ? 0.15 : text.split(/\s+/).length >= 18 ? 0.08 : 0;
  const raw = Math.min(1, coverage + lengthBonus);
  const score = Math.max(1, Math.min(5, Math.round(raw * 4) + 1));

  return {
    score,
    summary: summaryFor(score, covered.length, missing.length),
    covered,
    missing,
  };
}

function coversConcept(answer: string, source: string): boolean {
  const keywords = keywordsFrom(source);
  if (keywords.length === 0) {
    return false;
  }
  const hits = keywords.filter((word) => answer.includes(word)).length;
  return hits >= Math.min(2, keywords.length) || hits / keywords.length >= 0.34;
}

function keywordsFrom(source: string): string[] {
  return [...new Set(normalize(source).split(/\s+/).filter((word) => word.length >= 5 && !STOPWORDS.has(word)))].slice(
    0,
    12,
  );
}

function summaryFor(score: number, covered: number, missing: number): string {
  if (score >= 5) {
    return 'La respuesta cubre los conceptos centrales y se entiende con claridad.';
  }
  if (score >= 4) {
    return `Vas bien: aparecen ${covered} conceptos importantes. Todavía se puede precisar ${missing === 1 ? 'un punto' : 'algunos puntos'}.`;
  }
  if (score >= 3) {
    return 'Hay una base, pero faltan ideas que una buena respuesta suele incluir.';
  }
  if (score >= 2) {
    return 'La respuesta es breve o incompleta frente a lo que pide la pregunta.';
  }
  return 'Todavía no se ven los conceptos principales. Conviene rearmar la respuesta desde la idea central.';
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
