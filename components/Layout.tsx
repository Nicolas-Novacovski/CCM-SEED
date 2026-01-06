import React from 'react';
import { Sidebar } from './Sidebar';
import { ViewState, UserRole } from '../types';
import { User, Bell, ChevronDown, CalendarClock } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  userRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  currentTrimester: string;
  onChangeTrimester: (trim: string) => void;
  isGracePeriod: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  currentView, 
  onChangeView,
  userRole,
  onRoleChange,
  currentTrimester,
  onChangeTrimester,
  isGracePeriod
}) => {
  
  const getHeaderTitle = () => {
    switch (currentView) {
      case 'SCHOOLS':
        return 'Visão Geral da Rede (Escolas)';
      case 'CLASSES':
        return 'Gestão de Turmas';
      case 'STUDENTS':
        return 'Lista de Alunos';
      case 'ADMIN_MEIVS':
        return userRole === UserRole.ADMIN ? 'Gestão Geral de Usuários' : 'Gestão de MEIVs (Minha Escola)';
      case 'ADMIN_TRIMESTER':
        return 'Configuração Trimestral';
      default:
        return 'Sistema CCM';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pl-64">
      <Sidebar 
        currentView={currentView} 
        onChangeView={onChangeView}
        currentUserRole={userRole}
      />
      
      {/* Header */}
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
        <h1 className="text-xl font-bold text-[#233546]">
          {getHeaderTitle()}
        </h1>

        <div className="flex items-center gap-6">
           
           {/* Trimester Selector */}
           <div className="flex items-center gap-2 bg-[#A3C4D8]/20 rounded-lg p-1.5 border border-[#A3C4D8]">
             <CalendarClock className="w-4 h-4 text-[#233546]" />
             <span className="text-xs font-semibold text-[#233546] mr-1">PERÍODO:</span>
             <select 
               value={currentTrimester}
               onChange={(e) => onChangeTrimester(e.target.value)}
               className="text-sm bg-transparent font-bold text-[#233546] outline-none cursor-pointer"
             >
               <option value="1º">1º Trimestre {isGracePeriod ? '(Prazo Extendido)' : ''}</option>
               <option value="2º">2º Trimestre (Atual)</option>
               <option value="3º">3º Trimestre</option>
             </select>
           </div>

           {/* Role Switcher */}
           <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1 border border-gray-200">
             <span className="text-xs font-semibold px-2 text-gray-500">PERFIL (Demo):</span>
             <select 
              value={userRole}
              onChange={(e) => onRoleChange(e.target.value as UserRole)}
              className="text-sm bg-transparent font-medium text-[#233546] outline-none cursor-pointer"
             >
               <option value={UserRole.ADMIN}>Admin (SEED)</option>
               <option value={UserRole.MEIV}>MEIV</option>
               <option value={UserRole.DIRETIVA}>Diretiva</option>
             </select>
           </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-[#233546] transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="h-8 w-px bg-gray-200"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-[#233546] group-hover:text-[#24485D]">
                  {userRole === UserRole.ADMIN ? 'Admin Geral' : 'Usuário Escola'}
                </p>
                <p className="text-xs text-gray-500">{userRole}</p>
              </div>
              <div className="w-10 h-10 bg-[#233546] rounded-full flex items-center justify-center text-white shadow-md ring-2 ring-transparent group-hover:ring-[#A3C4D8] transition-all">
                <User className="w-5 h-5" />
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </header>

      <main className="p-8">
        {children}
      </main>
    </div>
  );
};