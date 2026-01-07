
import React, { useState, useEffect } from 'react';
import { X, Check, Trash2, Calendar, MapPin, Building, FileText } from 'lucide-react';
import { User, UserRole, School } from '../types';

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (user: Omit<User, 'id' | 'status'>) => void;
  currentUserRole: UserRole;
  currentSchoolId?: string; // If the creator is restricted to a school
  schools: School[];
  userToEdit?: User | null; // New prop for editing
}

export const UserModal: React.FC<UserModalProps> = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  currentUserRole,
  currentSchoolId,
  schools,
  userToEdit
}) => {
  const [name, setName] = useState('');
  const [cpf, setCpf] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.MEIV);
  
  // Selection States
  const [selectedNre, setSelectedNre] = useState('');
  const [selectedSchoolId, setSelectedSchoolId] = useState<string>(currentSchoolId || '');
  
  const [ordemServico, setOrdemServico] = useState('');
  const [createdAt, setCreatedAt] = useState(new Date().toISOString().split('T')[0]);

  // If the user is Diretiva, they can ONLY create MEIVs for their school
  const isRestricted = currentUserRole === UserRole.DIRETIVA;

  // Extract unique NREs for the dropdown
  const availableNres = Array.from(new Set(schools.map(s => s.nre))).sort();

  // Filter schools based on selected NRE
  const filteredSchools = selectedNre 
    ? schools.filter(s => s.nre === selectedNre)
    : schools;

  useEffect(() => {
    if (isOpen) {
       if (userToEdit) {
         // EDIT MODE: Populate fields
         setName(userToEdit.name);
         setCpf(userToEdit.cpf);
         setRole(userToEdit.role);
         setOrdemServico(userToEdit.ordemServico || '');
         setCreatedAt(userToEdit.createdAt || new Date().toISOString().split('T')[0]);
         
         if (userToEdit.schoolId) {
            setSelectedSchoolId(userToEdit.schoolId);
            const school = schools.find(s => s.id === userToEdit.schoolId);
            if (school) setSelectedNre(school.nre);
         } else if (userToEdit.nre) {
             // For NRE role
             setSelectedNre(userToEdit.nre);
             setSelectedSchoolId('');
         } else {
            setSelectedSchoolId('');
            setSelectedNre('');
         }
       } else {
         // CREATE MODE: Reset or Init logic
         if (isRestricted && currentSchoolId) {
           setSelectedSchoolId(currentSchoolId);
           const school = schools.find(s => s.id === currentSchoolId);
           if (school) setSelectedNre(school.nre);
         } else {
           // Reset for Admin
           setSelectedNre('');
           setSelectedSchoolId('');
           setRole(UserRole.MEIV);
           setName('');
           setCpf('');
           setOrdemServico('');
           setCreatedAt(new Date().toISOString().split('T')[0]);
         }
       }
    }
  }, [isOpen, schools, isRestricted, currentSchoolId, userToEdit]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && cpf && role) {
      onConfirm({
        name,
        cpf,
        role: isRestricted ? UserRole.MEIV : role,
        schoolId: (role === UserRole.MEIV || role === UserRole.DIRETIVA) ? selectedSchoolId : undefined,
        nre: role === UserRole.NRE ? selectedNre : undefined,
        ordemServico,
        createdAt
      });
      // Do not close here, let parent handle it (so we can clear state properly via effect or parent props)
    }
  };

  const handleNreChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newNre = e.target.value;
    setSelectedNre(newNre);
    setSelectedSchoolId(''); // Reset school when NRE changes
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[95vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div>
            <h2 className="text-2xl font-bold text-[#233546]">
              {userToEdit ? 'Editar Usuário' : 'Novo Usuário'}
            </h2>
            <p className="text-gray-500">
              {userToEdit ? 'Atualize os dados do perfil selecionado.' : 'Preencha os dados do perfil do usuário.'}
            </p>
          </div>
          <div className="flex items-center gap-3">
             <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
               <span className="font-bold text-sm">U</span>
             </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-lg font-bold text-[#233546]">Dados Cadastrais</h3>
            </div>

            <div className="space-y-6">
              {/* Nome */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 ml-1">Nome</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: João da Silva"
                  className="w-full px-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#233546] transition-all placeholder-gray-300"
                />
              </div>

              {/* CPF */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 ml-1">CPF</label>
                <input 
                  type="text" 
                  required
                  value={cpf}
                  onChange={(e) => setCpf(e.target.value)}
                  placeholder="000.000.000-00"
                  className="w-full px-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#233546] transition-all placeholder-gray-300 font-mono"
                />
              </div>

              {/* Função */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 ml-1">Função</label>
                <div className="relative">
                  <select 
                    value={isRestricted ? UserRole.MEIV : role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    disabled={isRestricted}
                    className={`w-full px-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#233546] appearance-none transition-all ${isRestricted ? 'bg-gray-100 text-gray-500' : ''}`}
                  >
                    <option value={UserRole.MEIV}>MEIV (Militar Estadual Inativo Voluntário)</option>
                    {!isRestricted && <option value={UserRole.DIRETIVA}>Equipe Diretiva</option>}
                    {!isRestricted && <option value={UserRole.NRE}>Chefe de NRE</option>}
                    {!isRestricted && <option value={UserRole.ADMIN}>Administrador (SEED)</option>}
                  </select>
                  <div className="absolute right-4 top-4 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              {/* Escola e NRE Section */}
              {(role === UserRole.MEIV || role === UserRole.DIRETIVA || role === UserRole.NRE) && (
                 <>
                   {/* NRE Selection (Now comes FIRST) */}
                   <div className="space-y-2">
                     <label className="text-sm font-medium text-gray-700 ml-1">NRE (Núcleo Regional)</label>
                     <div className="relative">
                        <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                        <select
                          value={selectedNre}
                          onChange={handleNreChange}
                          disabled={isRestricted}
                          className={`w-full pl-12 pr-10 py-3 bg-white text-gray-900 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#233546] appearance-none transition-all ${isRestricted ? 'bg-gray-100 text-gray-500' : ''}`}
                        >
                          <option value="">Selecione um Núcleo...</option>
                          {availableNres.map(nre => (
                            <option key={nre} value={nre}>{nre}</option>
                          ))}
                        </select>
                        <div className="absolute right-4 top-4 pointer-events-none">
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                     </div>
                   </div>

                   {/* School Selection (Filtered by NRE) - Hidden if role is NRE */}
                   {role !== UserRole.NRE && (
                     <div className="space-y-2">
                       <label className="text-sm font-medium text-gray-700 ml-1">Escola</label>
                       <div className="relative">
                         <Building className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                         <select 
                           value={isRestricted ? currentSchoolId : selectedSchoolId}
                           onChange={(e) => setSelectedSchoolId(e.target.value)}
                           disabled={isRestricted || !selectedNre}
                           className={`w-full pl-12 pr-10 py-3 bg-white text-gray-900 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#233546] appearance-none transition-all ${isRestricted || !selectedNre ? 'bg-gray-100 text-gray-500' : ''}`}
                         >
                           <option value="">
                             {!selectedNre ? 'Selecione um NRE primeiro' : 'Selecione a Escola...'}
                           </option>
                           {filteredSchools.map(school => (
                             <option key={school.id} value={school.id}>{school.name}</option>
                           ))}
                         </select>
                         <div className="absolute right-4 top-4 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                         </div>
                       </div>
                     </div>
                   )}
                 </>
              )}

              {/* Ordem de Serviço */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 ml-1">Ordem de Serviço</label>
                <input 
                  type="text" 
                  value={ordemServico}
                  onChange={(e) => setOrdemServico(e.target.value)}
                  placeholder="00000000"
                  className="w-full px-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#233546] transition-all placeholder-gray-300"
                />
              </div>

              {/* Data de Inclusão */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 ml-1">Data de inclusão</label>
                <div className="relative">
                   <Calendar className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                   <input 
                    type="date" 
                    value={createdAt}
                    onChange={(e) => setCreatedAt(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#233546] transition-all text-gray-700"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 rounded-b-2xl">
            <button 
              type="button"
              onClick={onClose}
              className="px-8 py-3 bg-white border border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
            >
              Voltar
            </button>
            <button 
              type="submit"
              className="px-8 py-3 bg-[#233546] text-white font-bold rounded-xl hover:bg-[#24485D] hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Check className="w-5 h-5" />
              Salvar
            </button>
          </div>
        </form>

        {/* Floating Action Button (Mock) */}
        <div className="absolute bottom-6 right-8">
           <button className="h-12 w-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg hover:scale-105 transition-transform">
             M
           </button>
        </div>
      </div>
    </div>
  );
};
