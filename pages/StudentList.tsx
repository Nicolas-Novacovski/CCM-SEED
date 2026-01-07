
import React, { useState, useEffect } from 'react';
import { Eye, Plus, FileText, ArrowLeft, Filter, CheckSquare, Square, History, Calendar, List, ScrollText, Trash2, Edit2, X, Save, Clock, Search, ChevronRight, ChevronDown, AlertTriangle } from 'lucide-react';
import { Student, Classroom, FOType } from '../types';
import { MOCK_FOS } from '../constants';

interface StudentListProps {
  selectedClass: Classroom;
  allStudents: Student[];
  currentTrimester: string;
  onBack: () => void;
  onAddFO: (selectedStudents: string[]) => void;
  onOpenReport: () => void;
  readOnly?: boolean;
  onDeleteFO?: (studentId: string, historyId: string) => void;
  onBulkDeleteFO?: (items: {studentId: string, historyId: string}[]) => void;
  onEditFO?: (studentId: string, historyId: string, foId: number, description: string, points: number) => void;
  onBulkEditFO?: (items: {studentId: string, historyId: string}[], foId: number, description: string, points: number) => void;
}

interface EditState {
  type: 'SINGLE' | 'BULK';
  studentId?: string; // For Single
  historyId?: string; // For Single
  items?: {studentId: string, historyId: string}[]; // For Bulk
  currentDescription?: string; // For Single Display
  currentPoints?: string; // For Single Display
  
  // Selection
  foId: number;
  description: string;
  points: string;
}

export const StudentList: React.FC<StudentListProps> = ({ 
  selectedClass, 
  allStudents, 
  currentTrimester,
  onBack, 
  onAddFO, 
  onOpenReport,
  readOnly = false,
  onDeleteFO,
  onBulkDeleteFO,
  onEditFO,
  onBulkEditFO
}) => {
  const [viewMode, setViewMode] = useState<'LIST' | 'DAILY_LOG'>('LIST');
  const classStudents = allStudents.filter(s => s.turmaId === selectedClass.id);
  
  // Selection State (List View - Student Selection)
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([]);
  const [expandedStudentId, setExpandedStudentId] = useState<string | null>(null);

  // Daily Log State
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  
  // Global Log/History Selection (Used for both Daily Log and Expanded List History)
  const [selectedLogIds, setSelectedLogIds] = useState<string[]>([]); // Key: "studentId|historyId"

  // Edit State
  const [editingItem, setEditingItem] = useState<EditState | null>(null);
  const [foSearchQuery, setFoSearchQuery] = useState('');

  // Delete Confirmation State
  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    type: 'SINGLE' | 'BULK';
    data: any;
  } | null>(null);

  useEffect(() => {
    setSelectedStudentIds([]);
    setExpandedStudentId(null);
    setSelectedLogIds([]); // Clear selection when class changes
  }, [selectedClass.id]);

  useEffect(() => {
    if (editingItem) {
        setFoSearchQuery('');
    }
  }, [editingItem]);

  // --- Helpers ---
  const toggleSelection = (id: string) => {
    if (readOnly) return;
    setSelectedStudentIds(prev => 
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (readOnly) return;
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

  const calculateTrimesterCredits = (student: Student) => {
    const baseCredits = 5.0;
    const trimesterPoints = student.history
      .filter(h => h.trimester === currentTrimester)
      .reduce((acc, h) => acc + h.points, 0);
    return baseCredits + trimesterPoints;
  };

  // --- Log/History Selection Logic ---
  const toggleLogSelection = (studentId: string, historyId: string) => {
    const key = `${studentId}|${historyId}`;
    setSelectedLogIds(prev => 
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  const toggleAllLogsInView = (logs: {studentId: string, id: string}[]) => {
     // Check if all provided logs are selected
     const allSelected = logs.every(l => selectedLogIds.includes(`${l.studentId}|${l.id}`));
     
     if (allSelected) {
        // Deselect these specific logs
        const idsToDeselect = logs.map(l => `${l.studentId}|${l.id}`);
        setSelectedLogIds(prev => prev.filter(id => !idsToDeselect.includes(id)));
     } else {
        // Select all these specific logs
        const newIds = logs.map(l => `${l.studentId}|${l.id}`);
        // Merge unique
        setSelectedLogIds(prev => [...new Set([...prev, ...newIds])]);
     }
  };

  // --- Daily Log Data ---
  const getDailyLogs = () => {
    return classStudents.flatMap(student => 
      student.history
        .filter(h => h.date.startsWith(selectedDate))
        .map(h => ({
          ...h,
          studentName: student.name,
          studentId: student.id
        }))
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };
  const dailyLogs = getDailyLogs();

  // --- Handlers ---
  const handleSaveEdit = () => {
    if (!editingItem) return;

    if (editingItem.type === 'SINGLE' && onEditFO && editingItem.studentId && editingItem.historyId) {
       onEditFO(
         editingItem.studentId, 
         editingItem.historyId, 
         editingItem.foId, 
         editingItem.description, 
         parseFloat(editingItem.points)
       );
    } else if (editingItem.type === 'BULK' && onBulkEditFO && editingItem.items) {
       onBulkEditFO(
         editingItem.items, 
         editingItem.foId, 
         editingItem.description, 
         parseFloat(editingItem.points)
       );
       setSelectedLogIds([]); // Clear selection after bulk edit
    }
    setEditingItem(null);
  };

  const confirmDelete = () => {
    if (!deleteConfirmation) return;

    if (deleteConfirmation.type === 'SINGLE') {
       const { studentId, historyId } = deleteConfirmation.data;
       if (onDeleteFO) onDeleteFO(studentId, historyId);
    } else if (deleteConfirmation.type === 'BULK') {
       const itemsToDelete = deleteConfirmation.data.map((key: string) => {
          const [studentId, historyId] = key.split('|');
          return { studentId, historyId };
       });
       if (onBulkDeleteFO) onBulkDeleteFO(itemsToDelete);
       setSelectedLogIds([]);
    }
    setDeleteConfirmation(null);
  };

  const filteredFos = MOCK_FOS.filter(fo => 
    fo.description.toLowerCase().includes(foSearchQuery.toLowerCase()) || 
    fo.classification.toLowerCase().includes(foSearchQuery.toLowerCase())
  );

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
             <h2 className="text-2xl font-bold text-[#233546]">{selectedClass.name}</h2>
             <span className="px-3 py-1 bg-[#A3C4D8]/30 text-[#24485D] text-xs font-bold rounded-full border border-[#A3C4D8]">
               {currentTrimester} Trimestre
             </span>
          </div>
        </div>

        <div className="flex gap-3">
          {viewMode === 'LIST' && (
            <button 
              onClick={onOpenReport}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 bg-white rounded-lg hover:bg-gray-50 text-[#233546] text-sm font-medium shadow-sm transition-all"
            >
              <FileText className="w-4 h-4 text-[#233546]" />
              Relatório
            </button>
          )}
          
          {viewMode === 'LIST' && !readOnly && (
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
          )}
        </div>
      </div>

      {/* View Switcher Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-1 inline-flex">
        <button
          onClick={() => setViewMode('LIST')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
            viewMode === 'LIST' 
              ? 'bg-[#233546] text-white shadow-sm' 
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <List className="w-4 h-4" />
          Listagem de Alunos
        </button>
        <button
          onClick={() => setViewMode('DAILY_LOG')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
            viewMode === 'DAILY_LOG' 
              ? 'bg-[#233546] text-white shadow-sm' 
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <ScrollText className="w-4 h-4" />
          Diário de Ocorrências
        </button>
      </div>

      {/* CONTENT: STUDENT LIST */}
      {viewMode === 'LIST' && (
        <>
          {/* Search Bar */}
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex gap-4">
              <input 
              type="text" 
              placeholder="Buscar aluno por nome..." 
              className="flex-1 px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#233546]"
            />
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600">
                <Filter className="w-4 h-4" />
                <span className="text-sm">Filtrar</span>
              </button>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
            <table className="w-full text-left">
              <thead className="bg-[#A3C4D8]/20 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 w-12">
                    {!readOnly ? (
                        <button onClick={toggleAll} className="text-gray-400 hover:text-[#233546]">
                          {selectedStudentIds.length === classStudents.length && classStudents.length > 0 ? <CheckSquare className="w-5 h-5 text-[#233546]" /> : <Square className="w-5 h-5" />}
                        </button>
                    ) : (
                        <span className="text-gray-300">#</span>
                    )}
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
                  const isExpanded = expandedStudentId === student.id;

                  // Get history for this student in current trimester
                  const studentHistory = student.history
                    .filter(h => h.trimester === currentTrimester)
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

                  // Calculate how many of THIS student's history items are selected globally
                  const selectedHistoryCount = studentHistory.filter(h => selectedLogIds.includes(`${student.id}|${h.id}`)).length;
                  const allHistorySelected = studentHistory.length > 0 && selectedHistoryCount === studentHistory.length;

                  return (
                    <React.Fragment key={student.id}>
                      <tr className={`hover:bg-[#A3C4D8]/10 transition-colors ${selectedStudentIds.includes(student.id) ? 'bg-[#A3C4D8]/20' : ''}`}>
                        <td className="px-6 py-4">
                          {!readOnly && (
                              <button onClick={() => toggleSelection(student.id)} className="text-gray-400 hover:text-[#233546]">
                                  {selectedStudentIds.includes(student.id) ? <CheckSquare className="w-5 h-5 text-[#233546]" /> : <Square className="w-5 h-5" />}
                              </button>
                          )}
                        </td>
                        <td className="px-6 py-4 font-medium text-[#233546]">{student.name}</td>
                        <td className="px-6 py-4 text-gray-600">{selectedClass.name.split(' - ')[0]}</td>
                        <td className="px-6 py-4 text-gray-600">{selectedClass.shift}</td>
                        <td className={`px-6 py-4 ${getCreditColor(currentScore)}`}>
                          {currentScore.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 flex justify-center gap-2">
                          <button 
                            onClick={() => setExpandedStudentId(isExpanded ? null : student.id)}
                            className={`flex items-center gap-1 px-3 py-1 rounded-lg transition-all text-xs font-medium border ${
                              isExpanded 
                                ? 'bg-[#233546] text-white border-[#233546]' 
                                : 'text-gray-500 hover:text-[#233546] hover:bg-[#A3C4D8]/20 border-transparent'
                            }`}
                            title="Ver Histórico Completo"
                          >
                            <History className="w-4 h-4" />
                            {historyCount}
                            {isExpanded ? <ChevronDown className="w-3 h-3 ml-1" /> : <ChevronRight className="w-3 h-3 ml-1" />}
                          </button>
                        </td>
                      </tr>
                      
                      {/* Expanded History Row */}
                      {isExpanded && (
                        <tr className="bg-gray-50/80 shadow-inner">
                          <td colSpan={6} className="px-6 py-4">
                             <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                               {/* Inner Header with Actions */}
                               <div className="px-4 py-2 bg-gray-100 border-b border-gray-200 flex justify-between items-center">
                                 <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Histórico de {currentTrimester}</span>
                                 
                                 {/* Bulk Actions for Student History */}
                                 {selectedHistoryCount > 0 && !readOnly && (
                                   <div className="flex gap-2">
                                     <button 
                                      onClick={() => {
                                        const items = studentHistory
                                          .filter(h => selectedLogIds.includes(`${student.id}|${h.id}`))
                                          .map(h => ({ studentId: student.id, historyId: h.id }));
                                        
                                        // Open Edit Modal in BULK mode
                                        setEditingItem({
                                          type: 'BULK',
                                          items: items,
                                          foId: 0,
                                          description: '',
                                          points: ''
                                        });
                                      }}
                                      className="flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded hover:bg-blue-200 transition-colors"
                                     >
                                       <Edit2 className="w-3 h-3" /> Editar Selecionados ({selectedHistoryCount})
                                     </button>
                                     <button 
                                      onClick={() => {
                                        const ids = studentHistory
                                           .filter(h => selectedLogIds.includes(`${student.id}|${h.id}`))
                                           .map(h => `${student.id}|${h.id}`);
                                        setDeleteConfirmation({ type: 'BULK', data: ids });
                                      }}
                                      className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded hover:bg-red-200 transition-colors"
                                     >
                                       <Trash2 className="w-3 h-3" /> Excluir Selecionados ({selectedHistoryCount})
                                     </button>
                                   </div>
                                 )}
                               </div>

                               {studentHistory.length > 0 ? (
                                 <table className="w-full text-sm">
                                   <thead>
                                      <tr className="border-b border-gray-100 bg-gray-50 text-xs text-gray-500 uppercase">
                                        <th className="px-4 py-2 w-10 text-center">
                                          {!readOnly && (
                                            <button 
                                              onClick={() => toggleAllLogsInView(studentHistory.map(h => ({studentId: student.id, id: h.id})))}
                                              className="hover:text-[#233546]"
                                            >
                                              {allHistorySelected 
                                                ? <CheckSquare className="w-4 h-4 text-[#233546]" /> 
                                                : <Square className="w-4 h-4 text-gray-300" />
                                              }
                                            </button>
                                          )}
                                        </th>
                                        <th className="px-4 py-2 w-32 text-left">Data</th>
                                        <th className="px-4 py-2 text-left">Fato</th>
                                        <th className="px-4 py-2 w-24 text-right">Pts</th>
                                        {!readOnly && <th className="px-4 py-2 w-24 text-right">Ações</th>}
                                      </tr>
                                   </thead>
                                   <tbody>
                                     {studentHistory.map(h => {
                                         const isSelected = selectedLogIds.includes(`${student.id}|${h.id}`);
                                         return (
                                           <tr key={h.id} className={`border-b last:border-0 border-gray-100 hover:bg-gray-50 ${isSelected ? 'bg-blue-50/50' : ''}`}>
                                              <td className="px-4 py-3 text-center">
                                                {!readOnly && (
                                                  <button onClick={() => toggleLogSelection(student.id, h.id)} className="text-gray-400 hover:text-[#233546]">
                                                    {isSelected 
                                                      ? <CheckSquare className="w-4 h-4 text-[#233546]" /> 
                                                      : <Square className="w-4 h-4 text-gray-300" />
                                                    }
                                                  </button>
                                                )}
                                              </td>
                                              <td className="px-4 py-3 w-32 text-gray-500 font-mono text-xs">
                                                {new Date(h.date).toLocaleDateString()}
                                              </td>
                                              <td className="px-4 py-3 text-gray-700">
                                                {h.description}
                                              </td>
                                              <td className={`px-4 py-3 w-24 text-right font-bold ${h.points > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {h.points > 0 ? '+' : ''}{h.points.toFixed(2)}
                                              </td>
                                              {!readOnly && (
                                                <td className="px-4 py-3 w-24 text-right">
                                                   <div className="flex justify-end gap-2">
                                                      <button 
                                                        onClick={() => setEditingItem({
                                                          type: 'SINGLE',
                                                          studentId: student.id,
                                                          historyId: h.id,
                                                          foId: h.foId,
                                                          description: h.description,
                                                          points: h.points.toString(),
                                                          currentDescription: h.description,
                                                          currentPoints: h.points.toString()
                                                        })}
                                                        className="p-1 text-blue-500 hover:bg-blue-50 rounded"
                                                      >
                                                        <Edit2 className="w-3.5 h-3.5" />
                                                      </button>
                                                      <button 
                                                        onClick={() => setDeleteConfirmation({ type: 'SINGLE', data: { studentId: student.id, historyId: h.id } })}
                                                        className="p-1 text-red-500 hover:bg-red-50 rounded"
                                                      >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                      </button>
                                                   </div>
                                                </td>
                                              )}
                                           </tr>
                                       );
                                     })}
                                   </tbody>
                                 </table>
                               ) : (
                                 <div className="p-4 text-center text-gray-400 text-sm">Nenhum registro encontrado neste trimestre.</div>
                               )}
                             </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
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
        </>
      )}

      {/* CONTENT: DAILY LOG */}
      {viewMode === 'DAILY_LOG' && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-4">
           
           <div className="flex flex-col sm:flex-row gap-4 justify-between items-end">
              {/* Date Filter */}
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center gap-4 w-full sm:w-auto">
                  <div className="flex items-center gap-2 text-[#233546] font-bold">
                    <Calendar className="w-5 h-5" />
                    <span>Data:</span>
                  </div>
                  <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#233546]"
                  />
              </div>

              {/* Bulk Actions */}
              {!readOnly && selectedLogIds.length > 0 && (
                <button 
                  onClick={() => setDeleteConfirmation({ type: 'BULK', data: selectedLogIds })}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg shadow-sm hover:bg-red-700 transition-colors flex items-center gap-2 font-medium"
                >
                  <Trash2 className="w-4 h-4" />
                  Excluir Selecionados ({selectedLogIds.length})
                </button>
              )}
           </div>

           {/* Log Table */}
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
             <table className="w-full text-left">
               <thead className="bg-[#A3C4D8]/20 border-b border-gray-200">
                 <tr>
                   <th className="px-6 py-4 w-12 text-center">
                     {!readOnly && (
                        <button onClick={() => toggleAllLogsInView(dailyLogs.map(l => ({studentId: l.studentId, id: l.id})))} className="text-gray-400 hover:text-[#233546]">
                          {selectedLogIds.length >= dailyLogs.length && dailyLogs.length > 0 
                            ? <CheckSquare className="w-5 h-5 text-[#233546]" /> 
                            : <Square className="w-5 h-5 text-gray-400" />
                          }
                        </button>
                     )}
                   </th>
                   <th className="px-6 py-4 font-bold text-[#233546] w-24">Hora</th>
                   <th className="px-6 py-4 font-bold text-[#233546] w-48">Aluno</th>
                   <th className="px-6 py-4 font-bold text-[#233546]">Descrição do Fato</th>
                   <th className="px-6 py-4 font-bold text-[#233546] w-32 text-center">Pontos</th>
                   {!readOnly && <th className="px-6 py-4 font-bold text-[#233546] w-24 text-right">Ações</th>}
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {dailyLogs.length > 0 ? (
                   dailyLogs.map((log) => {
                     const isSelected = selectedLogIds.includes(`${log.studentId}|${log.id}`);
                     return (
                      <tr key={log.id} className={`hover:bg-gray-50 ${isSelected ? 'bg-blue-50/50' : ''}`}>
                         <td className="px-6 py-4 text-center">
                            {!readOnly && (
                              <button onClick={() => toggleLogSelection(log.studentId, log.id)} className="text-gray-400 hover:text-[#233546]">
                                {isSelected 
                                  ? <CheckSquare className="w-5 h-5 text-[#233546]" /> 
                                  : <Square className="w-5 h-5 text-gray-300" />
                                }
                              </button>
                            )}
                         </td>
                         <td className="px-6 py-4 text-gray-500 text-sm font-mono">
                            {new Date(log.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                         </td>
                         <td className="px-6 py-4 font-medium text-[#233546]">{log.studentName}</td>
                         <td className="px-6 py-4 text-gray-700 text-sm">{log.description}</td>
                         <td className={`px-6 py-4 font-bold text-center ${log.points > 0 ? 'text-green-600' : 'text-red-600'}`}>
                           {log.points > 0 ? '+' : ''}{log.points.toFixed(2)}
                         </td>
                         {!readOnly && (
                           <td className="px-6 py-4">
                             <div className="flex justify-end gap-2">
                               <button 
                                 onClick={() => setEditingItem({
                                   type: 'SINGLE',
                                   studentId: log.studentId,
                                   historyId: log.id,
                                   foId: log.foId,
                                   description: log.description,
                                   points: log.points.toString(),
                                   currentDescription: log.description,
                                   currentPoints: log.points.toString()
                                 })}
                                 className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                 title="Editar"
                               >
                                 <Edit2 className="w-4 h-4" />
                               </button>
                               <button 
                                 onClick={() => setDeleteConfirmation({ type: 'SINGLE', data: { studentId: log.studentId, historyId: log.id } })}
                                 className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                                 title="Excluir"
                               >
                                 <Trash2 className="w-4 h-4" />
                               </button>
                             </div>
                           </td>
                         )}
                       </tr>
                     );
                   })
                 ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                        Nenhum registro encontrado para esta data ({new Date(selectedDate).toLocaleDateString()}).
                      </td>
                    </tr>
                 )}
               </tbody>
             </table>
           </div>
        </div>
      )}

      {/* Simplified Edit Modal Overlay */}
      {editingItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
           {/* Changed max-w-2xl to max-w-4xl for wider edit modal */}
           <div className="bg-white w-full max-w-4xl rounded-xl shadow-2xl p-6 flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh]">
              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <h3 className="text-lg font-bold text-[#233546]">
                  {editingItem.type === 'BULK' ? 'Alterar Fatos em Massa' : 'Alterar Fato Observável'}
                </h3>
                <button onClick={() => setEditingItem(null)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex flex-col gap-4 overflow-hidden">
                {/* Current FO Display - Only for SINGLE edit */}
                {editingItem.type === 'SINGLE' && (
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                     <div className="text-xs font-bold text-gray-500 uppercase mb-1">Fato Atual</div>
                     <div className="text-sm font-medium text-gray-800">{editingItem.currentDescription}</div>
                     <div className={`text-xs font-bold mt-2 ${parseFloat(editingItem.currentPoints || '0') > 0 ? 'text-green-600' : 'text-red-600'}`}>
                       {parseFloat(editingItem.currentPoints || '0') > 0 ? '+' : ''}{editingItem.currentPoints} pontos
                     </div>
                  </div>
                )}
                
                {/* Bulk Info Display */}
                {editingItem.type === 'BULK' && (
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex items-center gap-3">
                     <div className="p-2 bg-blue-100 rounded-full text-blue-600">
                        <Edit2 className="w-4 h-4" />
                     </div>
                     <div>
                       <div className="text-sm font-bold text-blue-800">Editando {editingItem.items?.length} itens selecionados</div>
                       <div className="text-xs text-blue-600">Todos os itens selecionados serão substituídos pelo novo Fato escolhido abaixo.</div>
                     </div>
                  </div>
                )}

                {/* Selection Area */}
                <div className="flex-1 flex flex-col gap-2 min-h-0">
                   <label className="block text-sm font-medium text-gray-700">
                     {editingItem.type === 'BULK' ? 'Selecione o Novo Fato para aplicar a todos:' : 'Trocar por outro Fato:'}
                   </label>
                   
                   {/* Search */}
                   <div className="relative">
                      <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                      <input 
                        type="text"
                        placeholder="Buscar novo fato por descrição ou tipo..."
                        value={foSearchQuery}
                        onChange={(e) => setFoSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#233546]"
                      />
                   </div>

                   {/* List - Changed max-h-64 to fixed h-[400px] */}
                   <div className="flex-1 overflow-y-auto border border-gray-200 rounded-lg bg-gray-50 h-[400px]">
                      {filteredFos.length > 0 ? (
                        filteredFos.map(fo => (
                          <div 
                            key={fo.id}
                            onClick={() => setEditingItem({
                              ...editingItem,
                              foId: fo.id,
                              description: fo.description,
                              points: fo.points.toString() // Points strictly from FO
                            })}
                            className={`p-3 border-b border-gray-100 cursor-pointer hover:bg-white transition-colors flex justify-between items-center gap-4 ${editingItem.foId === fo.id ? 'bg-blue-50 border-l-4 border-l-[#233546]' : ''}`}
                          >
                             <div className="flex-1">
                               <div className="flex items-center gap-2 mb-1">
                                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${fo.type === FOType.POSITIVE ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {fo.classification}
                                  </span>
                                  <span className="text-xs text-gray-400 font-mono">#{fo.code}</span>
                               </div>
                               <div className="text-sm text-gray-700 line-clamp-2">{fo.description}</div>
                             </div>
                             <div className={`text-sm font-bold whitespace-nowrap ${fo.points > 0 ? 'text-green-600' : 'text-red-600'}`}>
                               {fo.points > 0 ? '+' : ''}{fo.points}
                             </div>
                             {editingItem.foId === fo.id && <CheckSquare className="w-5 h-5 text-[#233546]" />}
                          </div>
                        ))
                      ) : (
                        <div className="p-4 text-center text-gray-500 text-sm">Nenhum fato encontrado.</div>
                      )}
                   </div>
                </div>
                
                {/* Manual Point Override REMOVED */}
                <div className="p-3 bg-blue-50 rounded-lg text-xs text-blue-700 flex items-start gap-2">
                   <AlertTriangle className="w-4 h-4 shrink-0" />
                   Os pontos são definidos automaticamente pelo Fato Observável selecionado e não podem ser alterados manualmente.
                </div>
              </div>

              <div className="flex justify-end gap-2 mt-2 pt-4 border-t border-gray-100">
                <button 
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveEdit}
                  disabled={!editingItem.foId} // Disable if no new FO selected
                  className={`px-4 py-2 text-white rounded-lg font-medium flex items-center gap-2 ${
                    !editingItem.foId 
                      ? 'bg-gray-300 cursor-not-allowed' 
                      : 'bg-[#233546] hover:bg-[#24485D]'
                  }`}
                >
                  <Save className="w-4 h-4" /> 
                  {editingItem.type === 'BULK' ? 'Confirmar Troca em Massa' : 'Confirmar Troca'}
                </button>
              </div>
           </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmation && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
           {/* Changed max-w-sm to max-w-md */}
           <div className="bg-white w-full max-w-md rounded-xl shadow-2xl p-6 flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex flex-col items-center text-center gap-3">
                 <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                    <Trash2 className="w-6 h-6" />
                 </div>
                 <h3 className="text-lg font-bold text-gray-900">Confirmar Exclusão</h3>
                 <p className="text-sm text-gray-500">
                    {deleteConfirmation.type === 'SINGLE' 
                      ? "Tem certeza que deseja remover este fato observável do histórico do aluno?" 
                      : `Tem certeza que deseja remover ${deleteConfirmation.data.length} fatos selecionados?`
                    }
                    <br/>Esta ação não pode ser desfeita.
                 </p>
              </div>
              <div className="flex gap-3 mt-2">
                 <button 
                   onClick={() => setDeleteConfirmation(null)}
                   className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
                 >
                   Cancelar
                 </button>
                 <button 
                   onClick={confirmDelete}
                   className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors shadow-sm"
                 >
                   Sim, Excluir
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
