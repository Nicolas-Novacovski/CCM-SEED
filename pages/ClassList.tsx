import React from 'react';
import { Eye, Download, ArrowLeft } from 'lucide-react';
import { Classroom, School } from '../types';
import { MOCK_CLASSES } from '../constants';

interface ClassListProps {
  onSelectClass: (cls: Classroom) => void;
  selectedSchool?: School | null;
  onBackToSchools?: () => void;
}

export const ClassList: React.FC<ClassListProps> = ({ onSelectClass, selectedSchool, onBackToSchools }) => {
  // Filter classes if a specific school is selected
  const filteredClasses = selectedSchool 
    ? MOCK_CLASSES.filter(c => c.schoolId === selectedSchool.id)
    : MOCK_CLASSES;

  return (
    <div className="space-y-6">
      
      {/* Header with optional back button for Admins navigating hierarchy */}
      <div className="flex flex-col gap-2">
        {onBackToSchools && (
          <button 
            onClick={onBackToSchools}
            className="self-start flex items-center text-gray-500 hover:text-[#233546] transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Voltar para Escolas
          </button>
        )}
        
        <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex flex-col">
             <span className="text-sm text-gray-500 font-medium">
               {selectedSchool ? `Turmas de: ${selectedSchool.name}` : 'Todas as Turmas'}
             </span>
             <div className="flex gap-4 mt-2">
                <input 
                  type="text" 
                  placeholder="Buscar turma..." 
                  className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#233546]"
                />
             </div>
          </div>
          <button className="flex items-center gap-2 bg-[#233546] text-white px-4 py-2 rounded-lg hover:bg-[#24485D] transition-colors shadow-sm">
            <Download className="w-4 h-4" />
            Exportar Relatório
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#A3C4D8]/20 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-bold text-[#233546]">Turma</th>
              <th className="px-6 py-4 font-bold text-[#233546]">Turno</th>
              <th className="px-6 py-4 font-bold text-[#233546]">Escola</th>
              <th className="px-6 py-4 font-bold text-[#233546]">NRE</th>
              <th className="px-6 py-4 font-bold text-[#233546] text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredClasses.length > 0 ? (
              filteredClasses.map((cls) => (
                <tr key={cls.id} className="hover:bg-[#A3C4D8]/10 transition-colors">
                  <td className="px-6 py-4 font-medium text-[#233546]">{cls.name}</td>
                  <td className="px-6 py-4 text-gray-600">{cls.shift}</td>
                  <td className="px-6 py-4 text-gray-600">{cls.schoolName}</td>
                  <td className="px-6 py-4 text-gray-600">{cls.nre}</td>
                  <td className="px-6 py-4 flex justify-center">
                    <button 
                      onClick={() => onSelectClass(cls)}
                      className="p-2 text-gray-500 hover:text-[#233546] hover:bg-[#A3C4D8]/20 rounded-full transition-all"
                      title="Ver Alunos"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                  Nenhuma turma encontrada para esta escola.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};