
import React from 'react';
import { Home, Users, BookOpen, Settings, ShieldAlert, GraduationCap } from 'lucide-react';
import { ViewState, UserRole } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  currentUserRole: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, currentUserRole }) => {
  const linkClass = (view: ViewState) => 
    `flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors cursor-pointer ${
      currentView === view 
        ? 'bg-[#24485D] text-white border-r-4 border-[#A3C4D8]' 
        : 'text-[#A3C4D8] hover:bg-[#24485D] hover:text-white'
    }`;

  // Helper to determine if user has access to user management
  const canManageUsers = currentUserRole === UserRole.ADMIN || currentUserRole === UserRole.DIRETIVA;
  const isNre = currentUserRole === UserRole.NRE;

  return (
    <div className="w-64 bg-[#233546] h-screen flex flex-col fixed left-0 top-0 z-10 shadow-xl">
      <div className="h-16 flex items-center px-6 bg-[#233546] border-b border-[#24485D]">
        <GraduationCap className="text-white w-8 h-8 mr-2" />
        <span className="text-white font-bold text-xl tracking-tight">CCM - Fatos</span>
      </div>

      <nav className="flex-1 mt-6">
        <div 
          className={linkClass((currentUserRole === UserRole.ADMIN || isNre) && currentView === 'SCHOOLS' ? 'SCHOOLS' : 'CLASSES')} 
          onClick={() => onChangeView((currentUserRole === UserRole.ADMIN || isNre) ? 'SCHOOLS' : 'CLASSES')}
        >
          <BookOpen className="w-5 h-5" />
          {currentUserRole === UserRole.ADMIN ? 'Visão Geral (Escolas)' : (isNre ? 'Visão Geral (NRE)' : 'Minhas Turmas')}
        </div>

        {/* User Management - Available for Admin and Directive Team */}
        {canManageUsers && (
           <div 
            className={linkClass('ADMIN_MEIVS')} 
            onClick={() => onChangeView('ADMIN_MEIVS')}
          >
            <Users className="w-5 h-5" />
            {currentUserRole === UserRole.ADMIN ? 'Gestão de Usuários' : 'Cadastrar MEIVs'}
          </div>
        )}

        {/* Trimester Config - Admin Only */}
        {currentUserRole === UserRole.ADMIN && (
          <div 
             className={linkClass('ADMIN_TRIMESTER')} 
             onClick={() => onChangeView('ADMIN_TRIMESTER')}
           >
             <Settings className="w-5 h-5" />
             Config. Trimestre
           </div>
        )}
      </nav>
    </div>
  );
};
