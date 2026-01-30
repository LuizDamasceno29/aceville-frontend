
import React, { useState } from 'react';
import { Solicitacao, RequestStatus } from '../types';
import { ICONS } from '../constants';

interface RequestListProps {
  requests: Solicitacao[];
  onSelectRequest: (req: Solicitacao) => void;
}

const RequestList: React.FC<RequestListProps> = ({ requests, onSelectRequest }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusColor = (status: RequestStatus) => {
    switch (status) {
      case RequestStatus.APROVADO: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case RequestStatus.REJEITADO: return 'bg-rose-100 text-rose-700 border-rose-200';
      case RequestStatus.PENDENTE_GESTOR:
      case RequestStatus.PENDENTE_AREA:
      case RequestStatus.PENDENTE_DIRETORIA: return 'bg-amber-100 text-amber-700 border-amber-200';
      case RequestStatus.AJUSTE_SOLICITADO: return 'bg-sky-100 text-sky-700 border-sky-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const filtered = requests.filter(r => 
    r.descricao.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.solicitante.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Minhas Solicitações</h2>
          <p className="text-slate-500">Listagem completa e filtros de solicitações.</p>
        </div>
        <div className="relative w-full md:w-80">
          <ICONS.Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por ID, descrição ou solicitante..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">ID / Descrição</th>
                <th className="px-6 py-4">Solicitante</th>
                <th className="px-6 py-4">Unidade / Setor</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Data Criação</th>
                <th className="px-6 py-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900">{req.id}</div>
                    <div className="text-sm text-slate-500 truncate max-w-[300px]">{req.descricao}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-medium">{req.solicitante}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-slate-900">{req.unidade}</div>
                    <div className="text-xs text-slate-400">{req.setor}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(req.status)}`}>
                      {req.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(req.dataCriacao).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => onSelectRequest(req)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      Detalhes <ICONS.ChevronRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center text-slate-400 italic">
                    <div className="flex flex-col items-center gap-2">
                      <ICONS.Search className="w-10 h-10 text-slate-200" />
                      Nenhuma solicitação encontrada para os critérios de busca.
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RequestList;
