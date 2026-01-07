
import React, { useState } from 'react';
import { School as SchoolIcon, MapPin, ChevronRight, Search, Building2, Map } from 'lucide-react';
import { School, UserRole } from '../types';
import { MOCK_SCHOOLS } from '../constants';

interface SchoolListProps {
  onSelectSchool: (school: School) => void;
  userRole?: UserRole;
  userNre?: string;
}

export const SchoolList: React.FC<SchoolListProps> = ({ onSelectSchool, userRole, userNre }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNre, setSelectedNre] = useState('');

  // Determine which schools to show based on role
  let schoolsToShow = MOCK_SCHOOLS;
  if (userRole === UserRole.NRE && userNre) {
    schoolsToShow = MOCK_SCHOOLS.filter(s => s.nre === userNre);
  }

  // Extract unique NREs from the *allowed* schools
  const availableNres = Array.from(new Set(schoolsToShow.map(s => s.nre))).sort();

  // Filter schools based on search and NRE
  const filteredSchools = schoolsToShow.filter(school => {
    const matchesSearch = 
      school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school.nre.toLowerCase().includes(searchTerm.toLowerCase());
    
    // If NRE user, they are already filtered by their NRE, so selectedNre filter is redundant but harmless unless they want to filter specific NRE (which they only have 1)
    const matchesNre = selectedNre ? school.nre === selectedNre : true;

    return matchesSearch && matchesNre;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-end">
           <div>
              <h2 className="text-3xl font-bold text-[#233546] tracking-tight">Escolas da Rede</h2>
              <p className="text-gray-500 mt-2 text-base">Gerencie e acesse as instituições de ensino cadastradas no sistema.</p>
           </div>
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar instituição, cidade..." 
              className="w-full pl-12 pr-4 py-3 bg-transparent border-none rounded-xl focus:ring-0 text-gray-900 placeholder-gray-400 font-medium"
            />
          </div>
          
          <div className="h-8 w-px bg-gray-200 my-auto hidden md:block"></div>
          
          {/* NRE Dropdown - Only show if user is Admin or if there are multiple NREs available */}
          {userRole !== UserRole.NRE && (
            <div className="relative md:w-64">
               <div className="absolute left-4 top-3.5 pointer-events-none">
                 <Map className="w-5 h-5 text-gray-400" />
               </div>
               <select 
                value={selectedNre}
                onChange={(e) => setSelectedNre(e.target.value)}
                className="w-full pl-12 pr-10 py-3 bg-transparent border-none rounded-xl focus:ring-0 text-gray-900 font-medium appearance-none cursor-pointer"
               >
                 <option value="">Todos os NREs</option>
                 {availableNres.map(nre => (
                   <option key={nre} value={nre}>{nre}</option>
                 ))}
               </select>
               <div className="absolute right-4 top-4 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
               </div>
            </div>
          )}
        </div>
      </div>

      {/* Modern Table View */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-8 py-5 text-xs font-semibold text-gray-500 uppercase tracking-wider w-20">ID</th>
              <th className="px-8 py-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Instituição</th>
              <th className="px-8 py-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Localização</th>
              <th className="px-8 py-5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-8 py-5 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredSchools.length > 0 ? (
              filteredSchools.map((school) => (
                <tr 
                  key={school.id} 
                  onClick={() => onSelectSchool(school)}
                  className="group hover:bg-blue-50/30 transition-all duration-200 cursor-pointer"
                >
                  <td className="px-8 py-6 text-xs font-mono text-gray-400 font-medium">{school.id}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-50 text-[#233546] rounded-xl flex items-center justify-center shadow-sm group-hover:bg-[#233546] group-hover:text-white transition-colors duration-300">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-[#233546] text-base group-hover:text-blue-900">{school.name}</span>
                        <span className="text-xs text-gray-500 mt-0.5 font-medium">Núcleo: {school.nre}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-gray-600">
                      <div className="p-1.5 bg-gray-100 rounded-full">
                         <MapPin className="w-3.5 h-3.5 text-gray-500" />
                      </div>
                      <span className="text-sm font-medium">{school.city}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                      </span>
                      <span className="text-sm font-bold text-emerald-700">Ativa</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      className="p-2 text-gray-400 hover:text-[#233546] hover:bg-blue-50 rounded-lg transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-8 py-16 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                       <SchoolIcon className="w-8 h-8 text-gray-300" />
                    </div>
                    <h3 className="text-gray-900 font-medium">Nenhuma escola encontrada</h3>
                    <p className="text-gray-500 text-sm">Tente ajustar seus filtros de busca ou NRE.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="flex justify-between items-center text-sm px-4">
        <span className="text-gray-500 font-medium">Mostrando <span className="text-gray-900">{filteredSchools.length}</span> instituições</span>
        <div className="flex gap-2">
           <button className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-white hover:shadow-sm transition-all disabled:opacity-50 text-sm font-medium bg-gray-50" disabled>Anterior</button>
           <button className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-white hover:shadow-sm transition-all text-sm font-medium bg-gray-50">Próximo</button>
        </div>
      </div>
    </div>
  );
};
