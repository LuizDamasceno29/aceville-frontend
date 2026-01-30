
import React from 'react';
import { UserRole, UserProfile, AreaResponsavel } from './types';


export const UNIDADES = ['Joinville (Matriz)', 'Itajaí', 'Curitiba', 'São Paulo', 'Porto Alegre', 'Caxias do Sul'];

// Lista exata solicitada pelo usuário
export const SETORES = [
  'Operação',
  'Frota',
  'Compras',
  'Marketing',
  'Inovação',
  'Rnc',
  'Financeiro',
  'Comercial',
  'RH',
  'SAC',
  'TI' // Mantido pois foi citado nos aprovadores fixos anteriormente
];

export const MOCK_USERS: UserProfile[] = [
  { id: '1', nome: 'João Solicitante', email: 'joao@aceville.com.br', role: UserRole.SOLICITANTE, unidades: ['Joinville (Matriz)'], setor: 'Operação' },
  { id: '2', nome: 'Marcos Gestor Unidade', email: 'marcos@aceville.com.br', role: UserRole.GESTOR_UNIDADE, unidades: ['Joinville (Matriz)', 'Itajaí'], setor: 'Operação' },
  
  // Aprovadores Fixos (Terceiro Passo)
  { id: '3', nome: 'Clamir', email: 'clamir@aceville.com.br', role: UserRole.GESTOR_AREA, unidades: ['Joinville (Matriz)'], setor: 'Compras', isFixedApprover: true },
  { id: '6', nome: 'Rafael', email: 'rafael@aceville.com.br', role: UserRole.GESTOR_AREA, unidades: ['Joinville (Matriz)'], setor: 'TI', isFixedApprover: true },
  { id: '7', nome: 'Anderson', email: 'anderson@aceville.com.br', role: UserRole.GESTOR_AREA, unidades: ['Joinville (Matriz)'], setor: 'Frota', isFixedApprover: true },
  { id: '8', nome: 'Willy', email: 'willy@aceville.com.br', role: UserRole.GESTOR_AREA, unidades: ['Joinville (Matriz)'], setor: 'Marketing', isFixedApprover: true },
  { id: '5', nome: 'Neia', email: 'neia@aceville.com.br', role: UserRole.DIRETORIA, unidades: ['Joinville (Matriz)'], setor: 'Financeiro', isFixedApprover: true },
  
  // Novos perfis para os setores adicionados
  { id: '10', nome: 'Bia Inovação', email: 'bia@aceville.com.br', role: UserRole.SOLICITANTE, unidades: ['Curitiba'], setor: 'Inovação' },
  { id: '11', nome: 'Carlos Rnc', email: 'carlos@aceville.com.br', role: UserRole.SOLICITANTE, unidades: ['Itajaí'], setor: 'Rnc' },
  { id: '12', nome: 'Sônia SAC', email: 'sonia@aceville.com.br', role: UserRole.SOLICITANTE, unidades: ['Joinville (Matriz)'], setor: 'SAC' },
  { id: '13', nome: 'Pedro Comercial', email: 'pedro@aceville.com.br', role: UserRole.SOLICITANTE, unidades: ['São Paulo'], setor: 'Comercial' },
  { id: '14', nome: 'Renata RH', email: 'renata@aceville.com.br', role: UserRole.SOLICITANTE, unidades: ['Porto Alegre'], setor: 'RH' },
  
  { id: '4', nome: 'Daniela', email: 'daniela@aceville.com.br', role: UserRole.DIRETORIA, unidades: ['Joinville (Matriz)'], setor: 'Diretoria' }
];

export const AREAS_RESPONSAVEIS = [
  AreaResponsavel.COMPRAS,
  AreaResponsavel.TI,
  AreaResponsavel.MARKETING,
  AreaResponsavel.FINANCEIRO,
  AreaResponsavel.FROTA
];

export const ICONS = {
  Truck: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
  ),
  ClipboardList: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>
  ),
  CheckCircle: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
  ),
  XCircle: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
  ),
  Clock: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  ),
  Plus: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
  ),
  Settings: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
  ),
  Search: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  ),
  ChevronRight: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m9 18 6-6-6-6"/></svg>
  ),
  User: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  ),
  Mail: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
  ),
  UserPlus: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
  )
};
