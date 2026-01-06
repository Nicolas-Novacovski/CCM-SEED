import React, { useState, useEffect } from 'react';
import { Eye, Plus, FileText, ArrowLeft, Filter, CheckSquare, Square, History } from 'lucide-react';
import { Student, Classroom } from '../types';

interface StudentListProps {
  selectedClass: Classroom;
  allStudents: Student[];
  currentTrimester: string;
  onBack: () => void;
  onAddFO: (selectedStudents: string[]) => void;
  onOpenReport: () => void;
}

export const StudentList: React.FC<StudentListProps> = ({ 
  selectedClass, 
  allStudents, 
  currentTrimester,
  onBack, 
  onAddFO, 
  onOpenReport 
}) => {
  const classStudents = allStudents.filter(s => s.turmaId === selectedClass.id);
  
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([]);

  useEffect(() => {
    setSelectedStudentIds([]);
  }, [selectedClass.id]);

  const toggleSelection = (id: string) => {
    setSelectedStudentIds(prev => 
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedStudentIds.length === classStudents.length) {
      setSelectedStudentIds([]);
    } else {
      setSelectedStudentIds(classStudents.map(s => s.id));
    }
  };

  const getCreditColor = (score: number) => {
    if (score >= 5) return 'text-green-600 font-bold';
    if (score >= 3) return 'text-orange-600 font-bold';
    return 'text-red-600 font-bold';
  };

  // Helper to calculate credits for the specific trimester view
  const calculateTrimesterCredits = (student: Student) => {
    const baseCredits = 5.0;
    const trimesterPoints = student.history
      .filter(h => h.trimester === currentTrimester)
      .reduce((acc, h) => acc + h.points, 0);
    return baseCredits + trimesterPoints;
  };

  return (
    <div className="space-y-6">
      {/* Header Action Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <button 
            onClick={onBack}
            className="flex items-center text-gray-500 hover:text-[#233546] mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Voltar para Turmas
          </button>
          <div className="flex items-center gap-3">
             <h2 className="text-2xl font-bold text-[#233546]">{selectedClass.name} - Lista de Alunos</h2>
             <span className="px-3 py-1 bg-[#A3C4D8]/30 text-[#24485D] text-xs font-bold rounded-full border border-[#A3C4D8]">
               Visualizando: {currentTrimester} Trimestre
             </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">Gerencie os créditos e atribua Fatos Observáveis.</p>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={onOpenReport}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 bg-white rounded-lg hover:bg-gray-50 text-[#233546] text-sm font-medium shadow-sm transition-all"
          >
            <FileText className="w-4 h-4 text-[#233546]" />
            Relatório {currentTrimester}
          </button>
          <button 
            onClick={() => onAddFO(selectedStudentIds)}
            disabled={selectedStudentIds.length === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium transition-all shadow-sm ${
              selectedStudentIds.length > 0 ? 'bg-[#233546] hover:bg-[#24485D] hover:shadow-md' : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            <Plus className="w-4 h-4" />
            Adicionar FOs ({selectedStudentIds.length})
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex gap-4">
          <input 
          type="text" 
          placeholder="Buscar aluno por nome..." 
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#233546]"
        />
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600">
            <Filter className="w-4 h-4" />
            <span className="text-sm">Filtrar</span>
          </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#A3C4D8]/20 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 w-12">
                <button onClick={toggleAll} className="text-gray-400 hover:text-[#233546]">
                  {selectedStudentIds.length === classStudents.length && classStudents.length > 0 ? <CheckSquare className="w-5 h-5 text-[#233546]" /> : <Square className="w-5 h-5" />}
                </button>
              </th>
              <th className="px-6 py-4 font-bold text-[#233546]">Nome</th>
              <th className="px-6 py-4 font-bold text-[#233546]">Série</th>
              <th className="px-6 py-4 font-bold text-[#233546]">Turno</th>
              <th className="px-6 py-4 font-bold text-[#233546]">Créditos ({currentTrimester})</th>
              <th className="px-6 py-4 font-bold text-[#233546] text-center">Histórico</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {classStudents.map((student) => {
              const currentScore = calculateTrimesterCredits(student);
              const historyCount = student.history.filter(h => h.trimester === currentTrimester).length;

              return (
                <tr key={student.id} className={`hover:bg-[#A3C4D8]/10 transition-colors ${selectedStudentIds.includes(student.id) ? 'bg-[#A3C4D8]/20' : ''}`}>
                  <td className="px-6 py-4">
                    <button onClick={() => toggleSelection(student.id)} className="text-gray-400 hover:text-[#233546]">
                        {selectedStudentIds.includes(student.id) ? <CheckSquare className="w-5 h-5 text-[#233546]" /> : <Square className="w-5 h-5" />}
                    </button>
                  </td>
                  <td className="px-6 py-4 font-medium text-[#233546]">{student.name}</td>
                  <td className="px-6 py-4 text-gray-600">{selectedClass.name.split(' - ')[0]}</td>
                  <td className="px-6 py-4 text-gray-600">{selectedClass.shift}</td>
                  <td className={`px-6 py-4 ${getCreditColor(currentScore)}`}>
                    {currentScore.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 flex justify-center gap-2">
                    <button 
                      className="flex items-center gap-1 px-3 py-1 text-gray-500 hover:text-[#233546] hover:bg-[#A3C4D8]/20 rounded-lg transition-all text-xs font-medium"
                      title="Ver Histórico Completo"
                    >
                      <History className="w-4 h-4" />
                      {historyCount} Reg.
                    </button>
                  </td>
                </tr>
              );
            })}
            {classStudents.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    Nenhum aluno encontrado nesta turma.
                  </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};