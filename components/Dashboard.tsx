
import React from 'react';
import { Solicitacao, RequestStatus } from '../types';
import { ICONS } from '../constants';

interface DashboardProps {
  stats: {
    total: number;
    pendentes: number;
    aprovados: number;
    rejeitados: number;
  };
  requests: Solicitacao[];
  onSelectRequest: (req: Solicitacao) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, requests, onSelectRequest }) => {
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

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Visão Geral</h2>
          <p className="text-slate-500">Acompanhamento das solicitações de compras da Aceville Transportes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Geral" value={stats.total} icon={ICONS.ClipboardList} color="text-slate-600" bg="bg-slate-50" />
        <StatCard label="Pendentes" value={stats.pendentes} icon={ICONS.Clock} color="text-amber-600" bg="bg-amber-50" />
        <StatCard label="Aprovados" value={stats.aprovados} icon={ICONS.CheckCircle} color="text-emerald-600" bg="bg-emerald-50" />
        <StatCard label="Rejeitados" value={stats.rejeitados} icon={ICONS.XCircle} color="text-rose-600" bg="bg-rose-50" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Solicitações Recentes</h3>
          <button className="text-blue-600 text-sm font-semibold hover:underline">Ver tudo</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">ID / Descrição</th>
                <th className="px-6 py-4">Solicitante</th>
                <th className="px-6 py-4">Unidade</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Data</th>
                <th className="px-6 py-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.slice(0, 5).map((req) => (
                <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900">{req.id}</div>
                    <div className="text-sm text-slate-500 truncate max-w-[200px]">{req.descricao}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{req.solicitante}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{req.unidade}</td>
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
                      className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
                    >
                      <ICONS.ChevronRight className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {requests.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-slate-400 italic">Nenhuma solicitação encontrada.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon: Icon, color, bg }: any) => (
  <div className={`${bg} p-6 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm`}>
    <div className={`p-4 rounded-xl bg-white shadow-sm ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-slate-500 text-sm font-medium">{label}</p>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
    </div>
  </div>
);

export default Dashboard;
