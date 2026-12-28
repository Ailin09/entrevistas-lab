import { Question } from '../models/question.model';
import { ANGULAR_QUESTIONS } from './questions.angular';
import { ARCHITECTURE_QUESTIONS } from './questions.architecture';
import { CSS_QUESTIONS } from './questions.css';
import { HUMAN_QUESTIONS } from './questions.human';
import { JAVASCRIPT_QUESTIONS } from './questions.javascript';
import { REACT_QUESTIONS } from './questions.react';
import { TYPESCRIPT_QUESTIONS } from './questions.typescript';

export const QUESTIONS: Question[] = [
  ...JAVASCRIPT_QUESTIONS,
  ...TYPESCRIPT_QUESTIONS,
  ...ANGULAR_QUESTIONS,
  ...REACT_QUESTIONS,
  ...CSS_QUESTIONS,
  ...ARCHITECTURE_QUESTIONS,
  ...HUMAN_QUESTIONS,
];

export function getQuestionById(id: string): Question | undefined {
  return QUESTIONS.find((question) => question.id === id);
}
