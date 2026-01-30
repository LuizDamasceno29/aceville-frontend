

import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ICONS } from '../constants';
import Cadastro from './Cadastro';

interface LoginProps {
  onLogin: (user: UserProfile) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showRegister, setShowRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:4100/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: username, password })
      });
      const data = await response.json();
      if (response.ok && data.user) {
        onLogin({
          id: String(data.user.id),
          nome: data.user.name || data.user.nome || '',
          email: data.user.email,
          role: data.user.role || 'SOLICITANTE',
          unidades: [data.user.unidade],
          setor: data.user.setor
        });
      } else {
        setError(data.message || 'Usuário ou senha inválidos.');
      }
    } catch (err) {
      setError('Erro de conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-500">
        <div className="bg-blue-600 p-8 text-center text-white">
          <div className="inline-flex p-4 bg-white/10 rounded-2xl mb-4">
            <ICONS.Truck className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Aceville Transportes</h2>
          <p className="text-blue-100 mt-2 font-medium">Sistema de Aprovação de Compras</p>
        </div>

        <div className="p-8">
          {!showRegister ? (
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                  Usuário (e-mail)
                </label>
                <input
                  type="email"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                  Senha
                </label>
                <input
                  type="password"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && <div className="text-red-600 text-sm text-center">{error}</div>}
              <div className="space-y-4">
                <button
                  type="submit"
                  className="w-full font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-3 active:scale-95 bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20"
                  disabled={loading}
                >
                  {loading ? 'Acessando...' : <>Acessar Sistema <ICONS.ChevronRight className="w-5 h-5" /></>}
                </button>
                <button
                  type="button"
                  className="w-full font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-3 active:scale-95 bg-slate-100 text-blue-600 border border-blue-100"
                  onClick={() => setShowRegister(true)}
                >
                  Criar novo cadastro <ICONS.UserPlus className="w-5 h-5" />
                </button>
                <div className="text-center">
                  <p className="text-xs text-slate-400">
                    Ambiente de Testes v1.0.5 - Logística e Transportes
                  </p>
                </div>
              </div>
            </form>
          ) : (
            <div>
              <h3 className="text-lg font-bold mb-4 text-center">Cadastro de Novo Usuário</h3>
              <Cadastro onSuccess={() => setShowRegister(false)} />
              <button
                type="button"
                className="mt-4 text-blue-600 underline w-full"
                onClick={() => setShowRegister(false)}
              >
                Voltar para login
              </button>
            </div>
          )}
        </div>
        <div className="bg-slate-50 p-6 border-t border-slate-100">
          <p className="text-[10px] text-slate-400 text-center uppercase font-bold tracking-[0.2em]">
            Tecnologia Aceville IT
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
