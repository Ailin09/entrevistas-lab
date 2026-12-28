import { Routes } from '@angular/router';
import { BankPage } from './pages/bank/bank';
import { HistoryPage } from './pages/history/history';
import { HomePage } from './pages/home/home';
import { InterviewPage } from './pages/interview/interview';
import { PracticePage } from './pages/practice/practice';
import { ProgressPage } from './pages/progress/progress';
import { ReviewPage } from './pages/review/review';
import { SimulatorPage } from './pages/simulator/simulator';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Inicio · EntrevistaLab' },
  { path: 'banco', component: BankPage, title: 'Banco · EntrevistaLab' },
  { path: 'banco/:id', component: PracticePage, title: 'Práctica · EntrevistaLab' },
  { path: 'simulador', component: SimulatorPage, title: 'Simulador · EntrevistaLab' },
  { path: 'entrevista', component: InterviewPage, title: 'Entrevista · EntrevistaLab' },
  { path: 'resultado/:id', component: ReviewPage, title: 'Resultado · EntrevistaLab' },
  { path: 'historial', component: HistoryPage, title: 'Historial · EntrevistaLab' },
  { path: 'progreso', component: ProgressPage, title: 'Progreso · EntrevistaLab' },
  { path: '**', redirectTo: '' },
];
