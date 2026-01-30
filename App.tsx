
import React, { useState, useEffect, useMemo } from 'react';
import { 
  UserRole, 
  RequestStatus, 
  Solicitacao, 
  UserProfile, 
  AreaResponsavel, 
  Cotacao,
  Historico,
  Notification
} from './types';
import { 
  UNIDADES, 
  SETORES, 
  MOCK_USERS, 
  ICONS, 
  AREAS_RESPONSAVEIS 
} from './constants';
import RequestForm from './components/RequestForm';
import Cadastro from './components/Cadastro';
import Dashboard from './components/Dashboard';
import RequestList from './components/RequestList';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import RequestDetail from './components/RequestDetail';
import EmailLogger from './components/EmailLogger';
import Login from './components/Login';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [solicitacoes, setSolicitacoes] = useState<Solicitacao[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [view, setView] = useState<'dashboard' | 'list' | 'create' | 'detail' | 'cadastro'>('dashboard');
  const [selectedRequest, setSelectedRequest] = useState<Solicitacao | null>(null);
  const [showEmailLog, setShowEmailLog] = useState(false);

  useEffect(() => {
    const savedRequests = localStorage.getItem('aceville_requests');
    if (savedRequests) {
      setSolicitacoes(JSON.parse(savedRequests));
    }
    const savedUser = localStorage.getItem('aceville_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const saveToStorage = (updated: Solicitacao[]) => {
    setSolicitacoes(updated);
    localStorage.setItem('aceville_requests', JSON.stringify(updated));
  };

  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    localStorage.setItem('aceville_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('aceville_user');
    setView('dashboard');
  };

  const sendEmail = (to: string, subject: string, body: string) => {
    const newNotification: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      to,
      subject,
      body,
      timestamp: new Date().toISOString()
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const handleCreateRequest = (request: Partial<Solicitacao>) => {
    if (!currentUser) return;
    
    const isFixed = currentUser.isFixedApprover || currentUser.role === UserRole.GESTOR_AREA;
    const nextStatus = isFixed ? RequestStatus.PENDENTE_DIRETORIA : RequestStatus.PENDENTE_GESTOR;
    
    const newRequest: Solicitacao = {
      id: `REQ-${Math.floor(Math.random() * 10000)}`,
      dataCriacao: new Date().toISOString(),
      solicitante: currentUser.nome,
      unidade: request.unidade || currentUser.unidades[0],
      setor: request.setor || currentUser.setor,
      descricao: request.descricao || '',
      cotacoes: request.cotacoes || [],
      status: nextStatus,
      historico: [{
        data: new Date().toISOString(),
        usuario: currentUser.nome,
        acao: 'Criação de Solicitação',
        statusAnterior: RequestStatus.RASCUNHO,
        statusNovo: nextStatus
      }]
    };

    saveToStorage([newRequest, ...solicitacoes]);

    if (nextStatus === RequestStatus.PENDENTE_GESTOR) {
      const gestorUnidade = MOCK_USERS.find(u => u.role === UserRole.GESTOR_UNIDADE && u.unidades.includes(newRequest.unidade));
      if (gestorUnidade) {
        sendEmail(gestorUnidade.email, `Aprovação Pendente: ${newRequest.id}`, `Olá ${gestorUnidade.nome}, o colaborador ${newRequest.solicitante} criou uma solicitação (${newRequest.descricao}) que aguarda sua aprovação.`);
      }
    } else {
      MOCK_USERS.filter(u => u.role === UserRole.DIRETORIA).forEach(dir => {
        sendEmail(dir.email, `Demanda Gestor p/ Diretoria: ${newRequest.id}`, `Olá ${dir.nome}, uma solicitação foi criada pelo gestor ${newRequest.solicitante} e requer sua aprovação final.`);
      });
    }

    setView('list');
  };

  const handleUpdateStatus = (
    id: string, 
    newStatus: RequestStatus, 
    area?: AreaResponsavel, 
    justificativa?: string, 
    newCotacoes?: Cotacao[], 
    newDescricao?: string,
    cotacaoAprovadaId?: string
  ) => {
    if (!currentUser) return;
    
    let requestSolicitanteEmail = '';
    let unidadeRequest = '';
    
    const updated = solicitacoes.map(req => {
      if (req.id === id) {
        requestSolicitanteEmail = MOCK_USERS.find(u => u.nome === req.solicitante)?.email || '';
        unidadeRequest = req.unidade;
        
        const hist: Historico = {
          data: new Date().toISOString(),
          usuario: currentUser.nome,
          acao: newStatus === RequestStatus.PENDENTE_GESTOR && req.status === RequestStatus.AJUSTE_SOLICITADO 
                 ? `Reenvio após Ajuste` 
                 : newStatus === RequestStatus.APROVADO 
                 ? `Aprovação Final - Cotação Selecionada`
                 : `Mudança de status para ${newStatus}`,
          statusAnterior: req.status,
          statusNovo: newStatus,
          justificativa
        };

        // Notificações ... (mantido igual)
        if (newStatus === RequestStatus.PENDENTE_AREA && area) {
          const gestorArea = MOCK_USERS.find(u => u.setor === area);
          if (gestorArea) sendEmail(gestorArea.email, `Nova demanda para seu setor: ${id}`, `Solicitação ${id} destinada ao seu setor.`);
        } else if (newStatus === RequestStatus.APROVADO) {
          sendEmail(requestSolicitanteEmail, `Solicitação APROVADA: ${id}`, `Sua solicitação ${id} foi aprovada.`);
        }

        return { 
          ...req, 
          status: newStatus, 
          areaResponsavel: area || req.areaResponsavel, 
          cotacoes: newCotacoes || req.cotacoes,
          descricao: newDescricao || req.descricao,
          cotacaoAprovadaId: cotacaoAprovadaId || req.cotacaoAprovadaId,
          historico: [...req.historico, hist] 
        };
      }
      return req;
    });

    saveToStorage(updated);
    if (selectedRequest?.id === id) {
      setSelectedRequest(updated.find(r => r.id === id) || null);
    }
  };

  const filteredRequests = useMemo(() => {
    if (!currentUser) return [];
    if (currentUser.role === UserRole.DIRETORIA) return solicitacoes;
    if (currentUser.role === UserRole.GESTOR_AREA) {
      return solicitacoes.filter(req => 
        req.areaResponsavel === currentUser.setor || 
        req.solicitante === currentUser.nome ||
        (req.status === RequestStatus.PENDENTE_AREA && req.areaResponsavel === currentUser.setor)
      );
    }
    if (currentUser.role === UserRole.GESTOR_UNIDADE) {
      return solicitacoes.filter(req => 
        currentUser.unidades.includes(req.unidade) || 
        req.solicitante === currentUser.nome
      );
    }
    return solicitacoes.filter(req => req.solicitante === currentUser.nome);
  }, [solicitacoes, currentUser]);

  const stats = {
    total: filteredRequests.length,
    pendentes: filteredRequests.filter(r => [RequestStatus.PENDENTE_GESTOR, RequestStatus.PENDENTE_AREA, RequestStatus.PENDENTE_DIRETORIA].includes(r.status)).length,
    aprovados: filteredRequests.filter(r => r.status === RequestStatus.APROVADO).length,
    rejeitados: filteredRequests.filter(r => r.status === RequestStatus.REJEITADO).length
  };

  if (!currentUser) return <Login onLogin={handleLogin} />;

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentView={view} setView={setView} userRole={currentUser.role} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          currentUser={currentUser} 
          setCurrentUser={setCurrentUser} 
          mockUsers={MOCK_USERS}
          onShowLog={() => setShowEmailLog(true)}
          notificationCount={notifications.length}
          onLogout={handleLogout}
        />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {view === 'dashboard' && <Dashboard stats={stats} requests={filteredRequests} onSelectRequest={(req) => { setSelectedRequest(req); setView('detail'); }} />}
          {view === 'list' && <RequestList requests={filteredRequests} onSelectRequest={(req) => { setSelectedRequest(req); setView('detail'); }} />}
          {view === 'create' && <RequestForm onSubmit={handleCreateRequest} onCancel={() => setView('dashboard')} user={currentUser} />}
          {view === 'detail' && selectedRequest && <RequestDetail request={selectedRequest} user={currentUser} onUpdateStatus={handleUpdateStatus} onBack={() => setView('list')} />}
          {view === 'cadastro' && <Cadastro />}
        </main>
      </div>
      {showEmailLog && <EmailLogger notifications={notifications} onClose={() => setShowEmailLog(false)} />}
    </div>
  );
};

export default App;
