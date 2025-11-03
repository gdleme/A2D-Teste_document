import type { Roles } from 'database';

export enum ERoles {
  COLABORADOR = 'COWORKER',
  GERENTE = 'MANAGER',
  ADMINISTRADOR = 'ADMIN'
}

export function TranslateRole(role: Roles): string | undefined {
  switch (role) {
    case 'ADMIN':
      return 'ADMINISTRADOR';
    case 'COWORKER':
      return 'COLABORADOR';
    case 'MANAGER':
      return 'GERENTE';
    case 'OWNER':
      return 'PROPRIETARIO';
    case 'VISITOR':
      return 'VISITANTE';
    default:
      return undefined;
  }
}
