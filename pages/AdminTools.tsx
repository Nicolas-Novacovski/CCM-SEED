
import React, { useState } from 'react';
import { Calendar, UserPlus, Trash2, RefreshCw, School, Shield, Briefcase, Search, Clock, CheckCircle2, AlertOctagon, Save, ArrowRight, Info, AlertCircle, Edit, Lock, Map } from 'lucide-react';
import { User, UserRole } from '../types';
import { MOCK_SCHOOLS } from '../constants';

interface AdminToolsProps {
  type: 'MEIVS' | 'TRIMESTER';
  users: User[];
  onOpenUserModal: () => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
  currentUserRole: UserRole;
  currentSchoolId?: string;
}

export const AdminTools: React.FC<AdminToolsProps> = ({ 
  type, 
  users, 
  onOpenUserModal,
  onEditUser,
  onDeleteUser,
  currentUserRole,
  currentSchoolId
}) => {
  
  // State for Trimester Form
  const [selectedTrimester, setSelectedTrimester] = useState(2);
  const [startDate, setStartDate] = useState("2025-05-13T08:00");
  const [endDate, setEndDate] = useState("2025-08-30T23:59");

  // State for User Search
  const [searchTerm, setSearchTerm] = useState('');
  
  // Logic to determine if a trimester is finished (Mocked logic: Trimester 1 is done)
  const isTrimesterFinished = selectedTrimester === 1;

  // --- MEIVS MANAGEMENT VIEW ---
  if (type === 'MEIVS') {
    let filteredUsers = currentUserRole === UserRole.DIRETIVA 
      ? users.filter(u => u.schoolId === currentSchoolId)
      : users.filter(u => u.role !== UserRole.ADMIN);

    // Apply Search Filter
    if (searchTerm) {
      filteredUsers = filteredUsers.filter(u => 
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.cpf.includes(searchTerm)
      );
    }

    const getRoleBadge = (role: UserRole) => {
      switch(role) {
        case UserRole.MEIV: 
          return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100"><Shield className="w-3 h-3"/> MEIV</span>;
        case UserRole.DIRETIVA:
          return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-100"><Briefcase className="w-3 h-3"/> Diretiva</span>;
        case UserRole.NRE:
          return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-orange-50 text-orange-700 border border-orange-100"><Map className="w-3 h-3"/> Chefe NRE</span>;
        default:
          return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700 border border-gray-200">Admin</span>;
      }
    };

    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
             <h2 className="text-2xl font-bold text-[#233546]">Gestão de Usuários</h2>
             <p className="text-gray-500 mt-1">
               {currentUserRole === UserRole.ADMIN ? 'Controle de acesso da Rede' : 'Controle de acesso da Escola'}
             </p>
          </div>
          <button 
            onClick={onOpenUserModal}
            className="flex items-center gap-2 bg-[#233546] text-white px-5 py-2.5 rounded-xl hover:bg-[#24485D] hover:shadow-lg transition-all shadow-sm font-medium text-sm"
          >
            <UserPlus className="w-4 h-4" />
            Novo Cadastro
          </button>
        </div>

        {/* Search Bar */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
           <div className="relative">
             <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
             <input 
               type="text" 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               placeholder="Buscar usuário por nome ou CPF..." 
               className="w-full pl-12 pr-4 py-3 bg-white text-gray-900 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#233546] transition-all"
             />
           </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="px-6 py-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Usuário</th>
                <th className="px-6 py-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Função</th>
                <th className="px-6 py-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Vínculo</th>
                <th className="px-6 py-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">CPF</th>
                <th className="px-6 py-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-5 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredUsers.length > 0 ? (
                filteredUsers.map(user => {
                   let vinculo = 'N/A';
                   if (user.schoolId) {
                     vinculo = MOCK_SCHOOLS.find(s => s.id === user.schoolId)?.name || 'Escola Desconhecida';
                   } else if (user.nre) {
                     vinculo = `NRE: ${user.nre}`;
                   }

                   return (
                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-5">
                        <div className="flex flex-col">
                          <span className="font-bold text-[#233546]">{user.name}</span>
                          <span className="text-xs text-gray-400">ID: {user.id}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">{getRoleBadge(user.role)}</td>
                      <td className="px-6 py-5 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          {user.nre ? <Map className="w-4 h-4 text-gray-400" /> : <School className="w-4 h-4 text-gray-400" />}
                          {vinculo}
                        </div>
                      </td>
                      <td className="px-6 py-5 text-sm font-mono text-gray-500">{user.cpf}</td>
                      <td className="px-6 py-5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200">
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-5 flex justify-end gap-2">
                        <button 
                          onClick={() => onEditUser(user)}
                          className="text-gray-400 hover:text-[#233546] hover:bg-gray-100 p-2 rounded-lg transition-colors"
                          title="Editar Usuário"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => onDeleteUser(user.id)}
                          className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                          title="Excluir Usuário"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                   )
                })
              ) : (
                <tr>
                   <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                     <div className="flex flex-col items-center gap-2">
                       <Search className="w-8 h-8 text-gray-300" />
                       <p>Nenhum usuário encontrado.</p>
                     </div>
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // --- TRIMESTER CONFIGURATION VIEW ---
  if (currentUserRole !== UserRole.ADMIN) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* 1. Visual Timeline (Status Only) */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-[#233546]">Status do Ciclo Letivo</h2>
          <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-100">
            Em operação
          </span>
        </div>
        <div className="relative flex justify-between items-center px-4 md:px-12 py-2">
          <div className="absolute left-0 top-1/2 w-full h-1 bg-gray-100 -z-10 rounded-full"></div>
          {[
            { id: 1, label: '1º Trimestre', status: 'done' },
            { id: 2, label: '2º Trimestre', status: 'active' },
            { id: 3, label: '3º Trimestre', status: 'pending' }
          ].map((step) => (
            <div key={step.id} className="flex flex-col items-center gap-2 bg-white px-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                step.status === 'done' ? 'bg-[#233546] border-[#233546] text-white' :
                step.status === 'active' ? 'bg-white border-[#233546] text-[#233546]' :
                'bg-gray-50 border-gray-200 text-gray-300'
              }`}>
                {step.status === 'done' ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-xs font-bold">{step.id}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left: Form Configuration */}
        <div className="md:col-span-2 space-y-6">
           <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 relative overflow-hidden">
             
             {isTrimesterFinished && (
                <div className="absolute top-0 right-0 p-4">
                  <span className="flex items-center gap-1 text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                    <Lock className="w-3 h-3" />
                    Finalizado
                  </span>
                </div>
             )}

             <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-4">
                <h3 className="text-lg font-bold text-[#233546]">Dados do trimestre atual</h3>
             </div>

             <div className="space-y-6">
                
                {/* Ano */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Ano do trimestre</label>
                  <select 
                    disabled={isTrimesterFinished}
                    className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#233546] focus:bg-white transition-all outline-none text-gray-700 font-medium cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                  </select>
                </div>

                {/* Número do trimestre (Radio) */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-gray-700">Número do trimestre</label>
                  <div className="flex gap-6">
                    {[1, 2, 3].map(num => (
                      <label key={num} className="flex items-center gap-2 cursor-pointer group">
                        <div className="relative flex items-center justify-center">
                          <input 
                            type="radio" 
                            name="trimester" 
                            checked={selectedTrimester === num}
                            onChange={() => {
                                setSelectedTrimester(num);
                                // Mock changing dates for demo purposes
                                if (num === 1) {
                                    setStartDate("2025-02-01T08:00");
                                    setEndDate("2025-05-10T23:59");
                                } else if (num === 2) {
                                    setStartDate("2025-05-13T08:00");
                                    setEndDate("2025-08-30T23:59");
                                } else {
                                    setStartDate("2025-09-01T08:00");
                                    setEndDate("2025-12-15T23:59");
                                }
                            }}
                            className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded-full checked:border-[#233546] checked:border-4 transition-all"
                          />
                        </div>
                        <span className="text-gray-700 font-medium group-hover:text-[#233546]">{num}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Data Inicio */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Data/hora de início</label>
                  <input 
                    type="datetime-local" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    disabled={isTrimesterFinished}
                    className="w-full px-4 py-3 bg-gray-200 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#233546] focus:bg-white transition-all outline-none text-gray-700 font-medium disabled:opacity-60 disabled:cursor-not-allowed"
                  />
                </div>

                {/* Data Fim */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Data/hora de fim</label>
                  <input 
                    type="datetime-local" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    disabled={isTrimesterFinished}
                    className="w-full px-4 py-3 bg-gray-200 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#233546] focus:bg-white transition-all outline-none text-gray-700 font-medium disabled:opacity-60 disabled:cursor-not-allowed" 
                  />
                </div>

                {/* Aviso Fixo / Regra de Negócio */}
                {isTrimesterFinished ? (
                   <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <p className="text-gray-500 text-sm flex items-center gap-2">
                         <Lock className="w-4 h-4" />
                         Este trimestre já foi encerrado e não pode ser editado.
                      </p>
                   </div>
                ) : (
                    <div className="mt-6">
                       <p className="text-red-600 text-sm font-medium leading-relaxed">
                         Atenção: A data final para inclusão de Fatos Observados é de 15 dias após o término do trimestre.
                         <br/>
                         <span className="text-xs text-red-500 font-normal mt-1 block">
                           O sistema encerrará automaticamente as edições em: <strong>Data Fim + 15 dias</strong> (Previsão).
                         </span>
                       </p>
                    </div>
                )}

             </div>
           </div>

           {/* Action Buttons */}
           {!isTrimesterFinished && (
             <div className="flex justify-end gap-4">
               <button className="px-6 py-3 text-gray-600 font-medium hover:bg-gray-100 rounded-xl transition-colors">
                 Cancelar
               </button>
               <button className="px-8 py-3 bg-[#233546] text-white font-bold rounded-xl hover:bg-[#24485D] shadow-lg flex items-center gap-2 transition-all hover:scale-[1.02]">
                 <Save className="w-5 h-5" />
                 Salvar Configurações
               </button>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
