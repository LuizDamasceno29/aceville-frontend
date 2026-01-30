
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Solicitacao, 
  UserProfile, 
  RequestStatus, 
  UserRole, 
  AreaResponsavel,
  Cotacao
} from '../types';
import { ICONS, AREAS_RESPONSAVEIS } from '../constants';

interface RequestDetailProps {
  request: Solicitacao;
  user: UserProfile;
  onUpdateStatus: (id: string, newStatus: RequestStatus, area?: AreaResponsavel, justification?: string, newCotacoes?: Cotacao[], newDescricao?: string, cotacaoAprovadaId?: string) => void;
  onBack: () => void;
}

const RequestDetail: React.FC<RequestDetailProps> = ({ request, user, onUpdateStatus, onBack }) => {
  const [justification, setJustification] = useState('');
  const [editDescricao, setEditDescricao] = useState(request.descricao);
  const [selectedArea, setSelectedArea] = useState<AreaResponsavel | undefined>(request.areaResponsavel || AREAS_RESPONSAVEIS[0]);
  const [showAddQuote, setShowAddQuote] = useState(false);
  const [selectedQuoteId, setSelectedQuoteId] = useState<string | undefined>(request.cotacaoAprovadaId);
  
  const [newQuote, setNewQuote] = useState<Partial<Cotacao>>({
    id: Math.random().toString(), 
    fornecedor: '', 
    valor: 0, 
    condicaoPagamento: '', 
    parcelas: 1, 
    juros: 0, 
    descontoAvista: 0, 
    possuiNF: true, 
    prazoEntrega: ''
  });

  useEffect(() => {
    setEditDescricao(request.descricao);
    setSelectedQuoteId(request.cotacaoAprovadaId);
  }, [request.id, request.cotacaoAprovadaId]);

  const isSolicitanteEmAjuste = user.role === UserRole.SOLICITANTE && 
                               request.status === RequestStatus.AJUSTE_SOLICITADO && 
                               request.solicitante === user.nome;

  const canApprove = () => {
    if (user.role === UserRole.DIRETORIA) return request.status === RequestStatus.PENDENTE_DIRETORIA;
    if (user.role === UserRole.GESTOR_UNIDADE) {
      return request.status === RequestStatus.PENDENTE_GESTOR && user.unidades.includes(request.unidade);
    }
    if (user.role === UserRole.GESTOR_AREA) {
      return request.status === RequestStatus.PENDENTE_AREA && request.areaResponsavel === user.setor;
    }
    return isSolicitanteEmAjuste;
  };

  // Identifica qual a cotação de menor valor real
  const lowestPriceId = useMemo(() => {
    if (request.cotacoes.length <= 1) return null;
    return [...request.cotacoes].sort((a, b) => a.valor - b.valor)[0]?.id;
  }, [request.cotacoes]);

  const handleAction = (type: 'APPROVE' | 'REJECT' | 'ADJUST') => {
    if ((type === 'REJECT' || type === 'ADJUST') && !justification) {
      alert('Justificativa é obrigatória para recusar ou pedir ajustes.');
      return;
    }

    // Se for aprovação na área ou diretoria, exige seleção de cotação
    if (type === 'APPROVE' && (request.status === RequestStatus.PENDENTE_AREA || request.status === RequestStatus.PENDENTE_DIRETORIA) && !selectedQuoteId) {
      alert('Por favor, selecione qual das cotações será a aprovada antes de prosseguir.');
      return;
    }

    let nextStatus: RequestStatus = request.status;
    let area: AreaResponsavel | undefined = request.areaResponsavel;

    if (type === 'APPROVE') {
      if (request.status === RequestStatus.PENDENTE_GESTOR) {
        nextStatus = RequestStatus.PENDENTE_AREA;
        area = selectedArea;
      } else if (request.status === RequestStatus.PENDENTE_AREA) {
        nextStatus = RequestStatus.PENDENTE_DIRETORIA;
      } else if (request.status === RequestStatus.PENDENTE_DIRETORIA) {
        nextStatus = RequestStatus.APROVADO;
      } else if (request.status === RequestStatus.AJUSTE_SOLICITADO) {
        nextStatus = RequestStatus.PENDENTE_GESTOR;
      }
    } else if (type === 'REJECT') {
      nextStatus = RequestStatus.REJEITADO;
    } else if (type === 'ADJUST') {
      nextStatus = RequestStatus.AJUSTE_SOLICITADO;
    }

    onUpdateStatus(request.id, nextStatus, area, justification, request.cotacoes, editDescricao, selectedQuoteId);
    setJustification('');
  };

  const handleAddQuote = () => {
    if (!newQuote.fornecedor || !newQuote.valor) {
      alert("Preencha fornecedor e valor.");
      return;
    }
    const updatedCotacoes = [...request.cotacoes, newQuote as Cotacao];
    onUpdateStatus(request.id, request.status, request.areaResponsavel, "Nova cotação adicionada", updatedCotacoes, request.descricao, selectedQuoteId);
    setShowAddQuote(false);
    setNewQuote({ id: Math.random().toString(), fornecedor: '', valor: 0, condicaoPagamento: '', parcelas: 1, juros: 0, descontoAvista: 0, possuiNF: true, prazoEntrega: '' });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20 animate-in slide-in-from-right duration-500">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-semibold transition-colors">
          <ICONS.ChevronRight className="w-5 h-5 rotate-180" /> Voltar para Lista
        </button>
        <span className={`px-4 py-1.5 rounded-full text-sm font-bold border ${
          request.status === RequestStatus.APROVADO ? 'bg-emerald-100 text-emerald-700 border-emerald-200' :
          request.status === RequestStatus.REJEITADO ? 'bg-rose-100 text-rose-700 border-rose-200' :
          'bg-amber-100 text-amber-700 border-amber-200'
        }`}>
          {request.status}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">{request.id}</h2>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400 font-bold uppercase">{request.unidade}</p>
                <p className="text-xs text-slate-400 font-bold uppercase">{request.setor}</p>
              </div>
            </div>
            <div className="pt-6 border-t border-slate-100">
              <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Descrição</h3>
              {isSolicitanteEmAjuste ? (
                <textarea className="w-full bg-white border-2 border-blue-100 rounded-xl p-4 text-slate-900" rows={4} value={editDescricao} onChange={e => setEditDescricao(e.target.value)} />
              ) : (
                <p className="text-slate-700 bg-slate-50 p-4 rounded-xl">{request.descricao}</p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xl font-bold text-slate-800">Cotações Anexadas</h3>
              {(user.role === UserRole.GESTOR_AREA || user.role === UserRole.DIRETORIA || isSolicitanteEmAjuste) && request.cotacoes.length < 5 && (
                <button onClick={() => setShowAddQuote(!showAddQuote)} className="text-sm font-bold text-blue-600 border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-50">
                  {showAddQuote ? 'Cancelar' : 'Nova Cotação'}
                </button>
              )}
            </div>

            {showAddQuote && (
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input type="text" className="w-full bg-white border border-slate-200 p-3 rounded-lg text-slate-900" placeholder="Fornecedor" value={newQuote.fornecedor} onChange={e => setNewQuote({...newQuote, fornecedor: e.target.value})} />
                  <input type="number" className="w-full bg-white border border-slate-200 p-3 rounded-lg text-slate-900" placeholder="Valor R$" value={newQuote.valor || ''} onChange={e => setNewQuote({...newQuote, valor: parseFloat(e.target.value) || 0})} />
                  <input type="text" className="w-full bg-white border border-slate-200 p-3 rounded-lg text-slate-900" placeholder="Prazo" value={newQuote.prazoEntrega} onChange={e => setNewQuote({...newQuote, prazoEntrega: e.target.value})} />
                  <button onClick={handleAddQuote} className="md:col-span-3 bg-blue-600 text-white font-bold py-3 rounded-xl">Adicionar</button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4">
              {request.cotacoes.map((cot) => {
                const isSelected = selectedQuoteId === cot.id;
                const isWinner = request.cotacaoAprovadaId === cot.id;
                const isLowest = lowestPriceId === cot.id;
                const canSelect = (user.role === UserRole.GESTOR_AREA && request.status === RequestStatus.PENDENTE_AREA && request.areaResponsavel === user.setor) ||
                                  (user.role === UserRole.DIRETORIA && request.status === RequestStatus.PENDENTE_DIRETORIA);

                return (
                  <div 
                    key={cot.id} 
                    onClick={() => canSelect && setSelectedQuoteId(cot.id)}
                    className={`bg-white rounded-xl border-2 transition-all cursor-default relative overflow-hidden flex flex-col md:flex-row ${
                      isSelected || isWinner ? 'border-blue-500 shadow-md ring-2 ring-blue-50' : 'border-slate-200'
                    } ${canSelect ? 'cursor-pointer hover:border-blue-300' : ''}`}
                  >
                    <div className={`p-6 flex items-center justify-center md:w-48 text-center flex-col gap-2 ${isSelected || isWinner ? 'bg-blue-600 text-white' : 'bg-slate-900 text-white'}`}>
                      <span className="text-xs font-bold uppercase opacity-60">Valor</span>
                      <span className="text-xl font-bold">R$ {cot.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                      {isLowest && <span className="bg-emerald-500 text-[10px] font-bold px-2 py-0.5 rounded-full">MENOR PREÇO</span>}
                      {(isSelected || isWinner) && <span className="bg-white text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full">SELECIONADA</span>}
                    </div>
                    <div className="flex-1 p-6 grid grid-cols-2 md:grid-cols-4 gap-4 bg-white text-slate-900">
                      <div className="col-span-2">
                        <p className="text-xs font-bold text-slate-400 uppercase">Fornecedor</p>
                        <p className="font-bold">{cot.fornecedor}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Pagamento</p>
                        <p className="text-sm">{cot.condicaoPagamento || 'A combinar'}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Prazo</p>
                        <p className="text-sm">{cot.prazoEntrega || 'Imediato'}</p>
                      </div>
                      {canSelect && (
                        <div className="col-span-2 md:col-span-4 flex justify-end">
                           <div className={`flex items-center gap-2 text-xs font-bold ${isSelected ? 'text-blue-600' : 'text-slate-400'}`}>
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300'}`}>
                                {isSelected && <ICONS.CheckCircle className="w-3 h-3" />}
                              </div>
                              {isSelected ? 'Cotação Selecionada para Aprovação' : 'Clique para selecionar esta cotação'}
                           </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <ICONS.Clock className="w-5 h-5 text-slate-400" /> Histórico
            </h3>
            <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
              {request.historico.map((hist, i) => (
                <div key={i} className="relative pl-8 text-slate-800">
                  <div className={`absolute left-0 top-1.5 w-[24px] h-[24px] rounded-full border-4 border-white z-10 ${i === request.historico.length - 1 ? 'bg-blue-500' : 'bg-slate-200'}`}></div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold">{hist.usuario}</span>
                    <span className="text-[10px] text-slate-400 uppercase">{new Date(hist.data).toLocaleString('pt-BR')}</span>
                    <span className="text-sm text-slate-600 mt-1">{hist.acao}</span>
                    {hist.justificativa && <p className="mt-2 text-sm italic bg-amber-50 p-2 rounded-lg text-amber-800 border border-amber-100">"{hist.justificativa}"</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {canApprove() && (
            <div className="bg-white p-6 rounded-2xl border-2 border-blue-100 shadow-lg sticky top-24">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <ICONS.CheckCircle className="w-5 h-5 text-blue-600" /> Ações
              </h3>
              <div className="space-y-4">
                {request.status === RequestStatus.PENDENTE_GESTOR && (
                  <select className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-sm text-slate-900" value={selectedArea} onChange={e => setSelectedArea(e.target.value as AreaResponsavel)}>
                    {AREAS_RESPONSAVEIS.map(area => <option key={area} value={area}>{area}</option>)}
                  </select>
                )}
                <textarea className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-900" placeholder="Justificativa (obrigatória para ajustes/recusa)" rows={3} value={justification} onChange={e => setJustification(e.target.value)} />
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => handleAction('APPROVE')} className="col-span-2 bg-emerald-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2">
                    <ICONS.CheckCircle className="w-5 h-5" /> {isSolicitanteEmAjuste ? 'Reenviar' : 'Aprovar'}
                  </button>
                  {!isSolicitanteEmAjuste && (
                    <>
                      <button onClick={() => handleAction('REJECT')} className="bg-rose-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2"><ICONS.XCircle className="w-4 h-4" /> Recusar</button>
                      <button onClick={() => handleAction('ADJUST')} className="border-2 border-blue-600 text-blue-600 font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-50"><ICONS.Settings className="w-4 h-4" /> Ajustes</button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestDetail;
