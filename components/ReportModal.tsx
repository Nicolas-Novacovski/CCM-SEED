import React from 'react';
import { X, Printer } from 'lucide-react';
import { Classroom, Student } from '../types';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  classroom: Classroom | null;
  students: Student[];
}

export const ReportModal: React.FC<ReportModalProps> = ({ isOpen, onClose, classroom, students }) => {
  if (!isOpen || !classroom) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm print:bg-white print:static print:block">
      <div className="bg-white w-full max-w-5xl h-[90vh] rounded-2xl shadow-2xl flex flex-col print:shadow-none print:w-full print:h-auto print:rounded-none overflow-hidden">
        
        {/* Header (No Print) */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center print:hidden bg-gray-50">
          <h2 className="text-xl font-bold text-[#233546]">Relatório Trimestral - {classroom.name}</h2>
          <div className="flex gap-2">
            <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-[#233546] text-white rounded-lg hover:bg-[#24485D] transition-colors shadow-sm">
              <Printer className="w-4 h-4" /> Imprimir
            </button>
            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-8 print:overflow-visible print:p-0">
          <div className="mb-8 text-center hidden print:block">
             <h1 className="text-2xl font-bold text-black uppercase tracking-wide">Relatório de Créditos Escolares</h1>
             <p className="text-gray-600 font-medium">Colégio Cívico-Militar - Sistema de Gestão</p>
             <p className="text-sm text-gray-500 mt-1">Gerado em: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="mb-6 bg-[#A3C4D8]/20 p-4 rounded-lg border border-[#A3C4D8]/50 print:bg-white print:border-black print:border">
            <div className="grid grid-cols-2 gap-4 text-sm text-[#233546] print:text-black">
              <div><strong className="font-semibold">Turma:</strong> {classroom.name}</div>
              <div><strong className="font-semibold">Turno:</strong> {classroom.shift}</div>
              <div><strong className="font-semibold">Escola:</strong> {classroom.schoolName}</div>
              <div><strong className="font-semibold">NRE:</strong> {classroom.nre}</div>
            </div>
          </div>

          <table className="w-full text-left border-collapse mb-8">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="py-2 text-sm font-bold text-[#233546] uppercase">Aluno</th>
                <th className="py-2 text-center text-sm font-bold text-[#233546] uppercase">Créditos Atuais</th>
                <th className="py-2 text-center text-sm font-bold text-[#233546] uppercase">Histórico (Qtd)</th>
              </tr>
            </thead>
            <tbody>
               {students.map(student => (
                 <tr key={student.id} className="border-b border-gray-100 print:border-gray-300 hover:bg-gray-50 print:hover:bg-white">
                   <td className="py-3 font-medium text-gray-800">{student.name}</td>
                   <td className={`py-3 text-center font-bold ${student.credits < 5 ? 'text-red-600' : 'text-green-600'}`}>
                     {student.credits.toFixed(2)}
                   </td>
                   <td className="py-3 text-center text-gray-500">
                     {student.history.length} registros
                   </td>
                 </tr>
               ))}
            </tbody>
          </table>

           {/* Detailed Summary */}
           <div className="mt-8 page-break-before">
             <h3 className="text-lg font-bold mb-4 border-b border-gray-200 pb-2 text-[#233546] print:text-black">Detalhamento de Ocorrências (Recentes)</h3>
             {students.flatMap(s => s.history.map(h => ({...h, studentName: s.name}))).length === 0 ? (
               <p className="text-gray-500 italic text-center py-4 bg-gray-50 rounded">Nenhum registro encontrado neste período.</p>
             ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#A3C4D8]/20 print:bg-white border-b border-gray-300">
                      <th className="py-2 px-2 text-left font-semibold text-[#233546]">Data</th>
                      <th className="py-2 px-2 text-left font-semibold text-[#233546]">Aluno</th>
                      <th className="py-2 px-2 text-left font-semibold text-[#233546]">Ocorrência</th>
                      <th className="py-2 px-2 text-right font-semibold text-[#233546]">Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.flatMap(s => s.history.map(h => ({...h, studentName: s.name})))
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .map((h) => (
                      <tr key={h.id} className="border-b border-gray-100 print:border-gray-300">
                        <td className="py-2 px-2 whitespace-nowrap text-gray-600">{new Date(h.date).toLocaleDateString()}</td>
                        <td className="py-2 px-2 font-medium text-gray-800 whitespace-nowrap">{h.studentName}</td>
                        <td className="py-2 px-2 text-gray-700">{h.description}</td>
                        <td className={`py-2 px-2 text-right font-bold ${h.points > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {h.points > 0 ? '+' : ''}{h.points.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             )}
           </div>
        </div>
      </div>
    </div>
  );
};