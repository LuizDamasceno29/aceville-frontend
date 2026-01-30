
export enum UserRole {
  SOLICITANTE = 'SOLICITANTE',
  GESTOR_UNIDADE = 'GESTOR_UNIDADE',
  GESTOR_AREA = 'GESTOR_AREA', // Compras, TI, Marketing, etc.
  DIRETORIA = 'DIRETORIA' // Daniela e Neia
}

export enum AreaResponsavel {
  COMPRAS = 'Compras',
  TI = 'TI',
  MARKETING = 'Marketing',
  FINANCEIRO = 'Financeiro',
  FROTA = 'Frota'
}

export enum RequestStatus {
  RASCUNHO = 'Rascunho',
  PENDENTE_GESTOR = 'Pendente Gestor Unidade',
  PENDENTE_AREA = 'Pendente Área Específica',
  PENDENTE_DIRETORIA = 'Pendente Diretoria',
  APROVADO = 'Aprovado Final',
  REJEITADO = 'Rejeitado',
  AJUSTE_SOLICITADO = 'Ajuste Solicitado'
}

export interface Cotacao {
  id: string;
  fornecedor: string;
  valor: number;
  condicaoPagamento: string;
  parcelas: number;
  juros: number;
  descontoAvista: number;
  possuiNF: boolean;
  prazoEntrega: string;
}

export interface Historico {
  data: string;
  usuario: string;
  acao: string;
  justificativa?: string;
  statusAnterior: RequestStatus;
  statusNovo: RequestStatus;
}

export interface Solicitacao {
  id: string;
  dataCriacao: string;
  solicitante: string;
  unidade: string;
  setor: string;
  descricao: string;
  cotacoes: Cotacao[];
  status: RequestStatus;
  areaResponsavel?: AreaResponsavel;
  historico: Historico[];
  unidadesAtendidas?: string[];
  cotacaoAprovadaId?: string; // ID da cotação selecionada pelo aprovador
}

export interface UserProfile {
  id: string;
  nome: string;
  email: string;
  role: UserRole;
  unidades: string[];
  setor: string;
  isFixedApprover?: boolean;
}

export interface Notification {
  id: string;
  to: string;
  subject: string;
  body: string;
  timestamp: string;
}
