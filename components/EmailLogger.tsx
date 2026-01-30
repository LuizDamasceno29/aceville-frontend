
import React from 'react';
import { Notification } from '../types';
import { ICONS } from '../constants';

interface EmailLoggerProps {
  notifications: Notification[];
  onClose: () => void;
}

const EmailLogger: React.FC<EmailLoggerProps> = ({ notifications, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/20 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <ICONS.Mail className="w-6 h-6 text-blue-400" />
            <h3 className="font-bold text-lg">Log de Notificações</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <ICONS.XCircle className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
          <p className="text-xs text-slate-400 italic px-2">
            Abaixo estão os e-mails que seriam disparados pelo servidor em cada etapa.
          </p>
          
          {notifications.map((n) => (
            <div key={n.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase">E-mail Enviado</span>
                <span className="text-[10px] text-slate-400">{new Date(n.timestamp).toLocaleTimeString()}</span>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Para:</p>
                <p className="text-sm font-semibold text-slate-800">{n.to}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Assunto:</p>
                <p className="text-sm font-medium text-slate-700">{n.subject}</p>
              </div>
              <div className="pt-2 border-t border-slate-50">
                <p className="text-sm text-slate-600 leading-relaxed italic">"{n.body}"</p>
              </div>
            </div>
          ))}

          {notifications.length === 0 && (
            <div className="h-64 flex flex-col items-center justify-center text-slate-400 gap-2">
              <ICONS.Mail className="w-12 h-12 opacity-20" />
              <p>Nenhum e-mail enviado ainda.</p>
            </div>
          )}
        </div>
        
        <div className="p-4 border-t border-slate-100 bg-white">
          <button 
            onClick={onClose}
            className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-colors"
          >
            Fechar Log
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailLogger;
