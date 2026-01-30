
import React, { useState, useEffect } from 'react';
import { UNIDADES, SETORES, ICONS } from '../constants';
import { Cotacao, UserProfile } from '../types';

interface RequestFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  user: UserProfile;
}

const RequestForm: React.FC<RequestFormProps> = ({ onSubmit, onCancel, user }) => {
  const [formData, setFormData] = useState({
    unidade: user.unidades[0] || '',
    setor: user.setor || '',
    descricao: '',
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      unidade: user.unidades[0] || '',
      setor: user.setor || ''
    }));
  }, [user]);

  const [cotacoes, setCotacoes] = useState<Partial<Cotacao>[]>([
    { id: '1', fornecedor: '', valor: 0, condicaoPagamento: '', parcelas: 1, juros: 0, descontoAvista: 0, possuiNF: true, prazoEntrega: '' }
  ]);

  const addCotacao = () => {
    if (cotacoes.length < 3) {
      setCotacoes([...cotacoes, { 
        id: Math.random().toString(), 
        fornecedor: '', 
        valor: 0, 
        condicaoPagamento: '', 
        parcelas: 1, 
        juros: 0, 
        descontoAvista: 0, 
        possuiNF: true, 
        prazoEntrega: '' 
      }]);
    }
  };

  const removeCotacao = (index: number) => {
    setCotacoes(cotacoes.filter((_, i) => i !== index));
  };

  const updateCotacao = (index: number, field: string, value: any) => {
    const updated = [...cotacoes];
    updated[index] = { ...updated[index], [field]: value };
    setCotacoes(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.descricao || cotacoes.length === 0) {
      alert("Por favor, preencha a descrição e adicione pelo menos uma cotação.");
      return;
    }
    onSubmit({ ...formData, cotacoes });
  };

  return (
    <div className="max-w-5xl mx-auto animate-in slide-in-from-bottom duration-500 pb-20">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Nova Solicitação de Compra</h2>
          <p className="text-slate-500">Preencha os dados e anexe as cotações para análise.</p>
        </div>
        <button 
          onClick={onCancel}
          className="px-4 py-2 text-slate-500 hover:text-slate-700 font-medium"
        >
          Cancelar
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-1">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Unidade</label>
            <div className="w-full border border-slate-100 bg-slate-50 rounded-lg p-3 text-slate-700 font-bold flex items-center justify-between">
              <span>{formData.unidade || 'Não informada'}</span>
              <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider bg-blue-100 px-2 py-0.5 rounded">Perfil Fixo</span>
            </div>
          </div>
          <div className="col-span-1">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Setor</label>
            <div className="w-full border border-slate-100 bg-slate-50 rounded-lg p-3 text-slate-700 font-bold flex items-center justify-between">
              <span>{formData.setor || 'Não informado'}</span>
              <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider bg-blue-100 px-2 py-0.5 rounded">Perfil Fixo</span>
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Descrição dos Itens / Justificativa</label>
            <textarea 
              rows={3}
              placeholder="Descreva o que precisa ser comprado e o motivo..."
              className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.descricao}
              onChange={(e) => setFormData({...formData, descricao: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              Cotações
              <span className="text-sm font-normal text-slate-500">({cotacoes.length}/3)</span>
            </h3>
            {cotacoes.length < 3 && (
              <button 
                type="button"
                onClick={addCotacao}
                className="flex items-center gap-2 text-blue-600 font-semibold text-sm hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
              >
                <ICONS.Plus className="w-4 h-4" /> Adicionar Cotação
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6">
            {cotacoes.map((cot, index) => (
              <div key={cot.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                <div className="flex justify-between items-start mb-6">
                  <h4 className="font-bold text-slate-700">Cotação {index + 1}</h4>
                  {cotacoes.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => removeCotacao(index)}
                      className="text-slate-300 hover:text-rose-500 transition-colors"
                    >
                      <ICONS.XCircle className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-1">
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Fornecedor</label>
                    <input 
                      type="text" 
                      className="w-full border border-slate-200 rounded p-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      value={cot.fornecedor}
                      onChange={(e) => updateCotacao(index, 'fornecedor', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Valor Total (R$)</label>
                    <input 
                      type="number" 
                      className="w-full border border-slate-200 rounded p-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      value={cot.valor}
                      onChange={(e) => updateCotacao(index, 'valor', parseFloat(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Prazo de Entrega</label>
                    <input 
                      type="text" 
                      className="w-full border border-slate-200 rounded p-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      value={cot.prazoEntrega}
                      onChange={(e) => updateCotacao(index, 'prazoEntrega', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Condição Pgto</label>
                    <input 
                      type="text" 
                      className="w-full border border-slate-200 rounded p-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      value={cot.condicaoPagamento}
                      onChange={(e) => updateCotacao(index, 'condicaoPagamento', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Parcelas / Juros</label>
                    <div className="flex gap-2">
                      <input 
                        type="number" 
                        placeholder="Parc."
                        className="w-1/2 border border-slate-200 rounded p-2 text-sm outline-none"
                        value={cot.parcelas}
                        onChange={(e) => updateCotacao(index, 'parcelas', parseInt(e.target.value))}
                      />
                      <input 
                        type="number" 
                        placeholder="Juros%"
                        className="w-1/2 border border-slate-200 rounded p-2 text-sm outline-none"
                        value={cot.juros}
                        onChange={(e) => updateCotacao(index, 'juros', parseFloat(e.target.value))}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-6 pt-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={cot.possuiNF}
                        onChange={(e) => updateCotacao(index, 'possuiNF', e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded" 
                      />
                      <span className="text-sm text-slate-600">Possui NF?</span>
                    </label>
                    <div className="flex-1">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Desc. À Vista (%)</label>
                      <input 
                        type="number" 
                        className="w-full border border-slate-200 rounded p-1 text-sm outline-none"
                        value={cot.descontoAvista}
                        onChange={(e) => updateCotacao(index, 'descontoAvista', parseFloat(e.target.value))}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-6 border-t border-slate-100">
          <button 
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center gap-3 active:scale-95"
          >
            Enviar para Aprovação <ICONS.ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default RequestForm;
