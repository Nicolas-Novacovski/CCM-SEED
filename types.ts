
export enum UserRole {
  ADMIN = 'ADMIN_SEED',
  NRE = 'CHEFE_NRE',
  MEIV = 'MEIV',
  DIRETIVA = 'EQUIPE_DIRETIVA'
}

export enum FOType {
  POSITIVE = 'FO+',
  NEGATIVE = 'FO-'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  schoolId?: string; // Optional because ADMIN/NRE might not be tied to one school
  nre?: string; // Optional: specific for NRE role
  cpf: string;
  ordemServico?: string;
  createdAt?: string;
  status: 'ATIVO' | 'INATIVO';
}

export interface FO {
  id: number;
  code: number; // The visual number from the PDF (N.º)
  description: string;
  type: FOType;
  points: number;
  classification: 'Ótimo' | 'Muito Bom' | 'Bom' | 'Regular' | 'Ruim' | 'Péssimo' | 'Leve' | 'Média' | 'Grave' | 'Gravíssima';
}

export interface Student {
  id: string;
  name: string;
  turmaId: string;
  credits: number; // Calculated dynamically
  history: FOHistory[];
}

export interface FOHistory {
  id: string;
  foId: number;
  date: string; // ISO Date
  trimester: string; // '1º', '2º', '3º'
  assignedBy: string; // Name of MEIV or Director
  description: string;
  points: number;
}

export interface Classroom {
  id: string;
  schoolId: string; // Link to School
  name: string; // e.g., "8º Ano - A"
  shift: 'Manhã' | 'Tarde' | 'Noite';
  schoolName: string;
  nre: string; // Núcleo Regional
}

export interface School {
  id: string;
  name: string;
  nre: string;
  city: string;
}

// Navigation state
export type ViewState = 'SCHOOLS' | 'CLASSES' | 'STUDENTS' | 'ADMIN_MEIVS' | 'ADMIN_TRIMESTER';
