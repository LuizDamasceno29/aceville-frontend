
import React from 'react';
import { UserProfile } from '../types';
import { ICONS } from '../constants';

interface HeaderProps {
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  mockUsers: UserProfile[];
  onShowLog: () => void;
  notificationCount: number;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentUser, setCurrentUser, mockUsers, onShowLog, notificationCount, onLogout }) => {
  return (
    <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-slate-800">Sistema de Compras</h1>
        <span className="hidden md:block text-slate-400">|</span>
        <div className="hidden md:flex items-center gap-2 text-sm text-slate-500">
          <ICONS.User className="w-4 h-4" />
          <span>Olá, <strong>{currentUser.nome}</strong></span>
          <span className="px-2 py-0.5 bg-slate-100 rounded-full text-xs font-semibold uppercase">{currentUser.role.replace('_', ' ')}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={onShowLog}
          className="relative p-2 text-slate-400 hover:text-blue-600 transition-colors bg-slate-50 rounded-full"
          title="Ver Log de E-mails Enviados"
        >
          <ICONS.Mail className="w-5 h-5" />
          {notificationCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-bounce">
              {notificationCount}
            </span>
          )}
        </button>

        <div className="h-6 w-[1px] bg-slate-200 mx-2"></div>

        <button 
          onClick={onLogout}
          className="flex items-center gap-2 text-sm font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 px-4 py-2 rounded-lg transition-colors"
        >
          Sair
        </button>
      </div>
    </header>
  );
};

export default Header;
