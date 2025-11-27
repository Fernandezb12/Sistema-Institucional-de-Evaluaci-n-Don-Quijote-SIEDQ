export interface User {
  id: number;
  nombreCompleto: string;
  email: string;
  rol: 'ADMIN' | 'PROFESOR';
}

export interface Assignment {
  id: number;
  group: { id: number; nombre: string };
  subject: { id: number; nombre: string };
}

export interface StudentResultRow {
  estudiante: string;
  totalCorrectas: number;
  totalPreguntas: number;
  porcentaje: number;
  aprobado: boolean;
}
