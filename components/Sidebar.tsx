
import React from 'react';
import { ICONS } from '../constants';
import { UserRole } from '../types';

interface SidebarProps {
  currentView: string;
  setView: (view: any) => void;
  userRole: UserRole;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, userRole }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Início', icon: ICONS.Truck },
    { id: 'list', label: 'Minhas Solicitações', icon: ICONS.ClipboardList },
    { id: 'create', label: 'Nova Solicitação', icon: ICONS.Plus },
    // Cadastro removido do menu
  ];

  return (
    <aside className="w-20 md:w-64 bg-slate-900 text-white flex flex-col transition-all duration-300">
      <div className="h-16 flex items-center px-4 md:px-6 bg-slate-950">
        <ICONS.Truck className="w-8 h-8 text-blue-400 flex-shrink-0" />
        <span className="ml-3 font-bold text-lg tracking-tight hidden md:block">ACEVILLE</span>
      </div>

      <nav className="flex-1 mt-6 px-2 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center p-3 rounded-lg transition-colors ${
              currentView === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon className="w-6 h-6 flex-shrink-0" />
            <span className="ml-3 font-medium hidden md:block">{item.label}</span>
          </button>
        ))}

        {userRole === UserRole.DIRETORIA && (
          <div className="pt-4 mt-4 border-t border-slate-800">
            <p className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:block">
              Administração
            </p>
            <button
              onClick={() => setView('list')}
              className={`w-full flex items-center p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white`}
            >
              <ICONS.Settings className="w-6 h-6 flex-shrink-0" />
              <span className="ml-3 font-medium hidden md:block">Configurações</span>
            </button>
          </div>
        )}
      </nav>

      <div className="p-4 border-t border-slate-800 hidden md:block">
        <div className="bg-slate-800 rounded-lg p-3">
          <p className="text-xs text-slate-500 font-medium">Logística & Transporte</p>
          <p className="text-sm font-semibold text-white">Aceville v1.0.4</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
