
import React, { useState, useEffect } from 'react';
import { X, Search, Check, AlertTriangle, Square, CheckSquare, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { FO, FOType } from '../types';
import { MOCK_FOS } from '../constants';

interface FOModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedStudentCount: number;
  onConfirm: (fos: FO[], notify: boolean) => void;
}

export const FOModal: React.FC<FOModalProps> = ({ isOpen, onClose, selectedStudentCount, onConfirm }) => {
  const [selectedType, setSelectedType] = useState<FOType>(FOType.POSITIVE);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedFos, setSelectedFos] = useState<FO[]>([]);
  const [notifyParents, setNotifyParents] = useState(false);
  const [expandedFoId, setExpandedFoId] = useState<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedFos([]);
      setExpandedFoId(null);
      setNotifyParents(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Define Groups Order
  const POSITIVE_GROUPS = ['Bom', 'Muito Bom', 'Ótimo'];
  const NEGATIVE_GROUPS = ['Leve', 'Média', 'Grave', 'Gravíssima'];
  
  const currentGroups = selectedType === FOType.POSITIVE ? POSITIVE_GROUPS : NEGATIVE_GROUPS;

  const filteredFos = MOCK_FOS.filter(fo => 
    fo.type === selectedType && 
    fo.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFoSelection = (fo: FO) => {
    setSelectedFos(prev => {
      const exists = prev.find(f => f.id === fo.id);
      if (exists) {
        return prev.filter(f => f.id !== fo.id);
      } else {
        return [...prev, fo];
      }
    });
  };

  const handleSubmit = () => {
    if (selectedFos.length > 0) {
      onConfirm(selectedFos, notifyParents);
    }
  };

  const isSelected = (id: number) => selectedFos.some(f => f.id === id);
  const totalPoints = selectedFos.reduce((acc, fo) => acc + fo.points, 0);

  // Helper for Group Styling
  const getGroupStyle = (classification: string) => {
    switch (classification) {
      // Positive
      case 'Bom': return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-100', badge: 'bg-blue-100' };
      case 'Muito Bom': return { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-100', badge: 'bg-indigo-100' };
      case 'Ótimo': return { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-100', badge: 'bg-purple-100' };
      // Negative
      case 'Leve': return { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-100', badge: 'bg-yellow-100' };
      case 'Média': return { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-100', badge: 'bg-orange-100' };
      case 'Grave': return { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-100', badge: 'bg-red-100' };
      case 'Gravíssima': return { bg: 'bg-red-100', text: 'text-red-900', border: 'border-red-200', badge: 'bg-red-200' };
      default: return { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-100', badge: 'bg-gray-100' };
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      {/* Changed max-h-[90vh] to h-[90vh] to force it to be large */}
      <div className="bg-white w-full max-w-7xl rounded-2xl shadow-2xl flex flex-col h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl">
          <div>
            <h2 className="text-xl font-bold text-[#233546]">Adicionar Fatos Observáveis</h2>
            <p className="text-sm text-gray-500 mt-1">
              Atribuindo para <span className="font-bold text-[#24485D]">{selectedStudentCount} aluno(s)</span> selecionado(s).
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Filters and Search */}
        <div className="px-6 py-4 border-b border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4 bg-white z-10">
           {/* Toggle Type */}
           <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
            <button 
              onClick={() => { setSelectedType(FOType.POSITIVE); }}
              className={`flex-1 py-2 rounded-md font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                selectedType === FOType.POSITIVE 
                  ? 'bg-white text-green-700 shadow-sm ring-1 ring-black/5' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
               Mérito (FO+)
            </button>
            <button 
              onClick={() => { setSelectedType(FOType.NEGATIVE); }}
              className={`flex-1 py-2 rounded-md font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                selectedType === FOType.NEGATIVE 
                  ? 'bg-white text-red-700 shadow-sm ring-1 ring-black/5' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
               Demérito (FO-)
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar por descrição ou código..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-white text-gray-900 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#233546]"
            />
          </div>
        </div>

        {/* Content - Grouped List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-white">
          
          {currentGroups.map(group => {
             const groupFos = filteredFos.filter(fo => fo.classification === group);
             if (groupFos.length === 0) return null;

             const style = getGroupStyle(group);

             return (
               <div key={group} className={`rounded-xl border ${style.border} overflow-hidden`}>
                 {/* Group Header */}
                 <div className={`px-4 py-3 flex items-center gap-3 ${style.bg} border-b ${style.border}`}>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-white/60 ${style.text}`}>
                      Nível
                    </span>
                    <h3 className={`font-bold text-lg ${style.text}`}>{group}</h3>
                    <div className="flex-1 h-px bg-current opacity-10"></div>
                    <span className={`text-xs font-bold ${style.text}`}>
                      {groupFos.length} opções
                    </span>
                 </div>

                 {/* Items Table */}
                 <table className="w-full text-left">
                    <thead className="bg-white text-xs uppercase text-gray-400 font-semibold border-b border-gray-100">
                      <tr>
                        <th className="px-4 py-2 w-12 text-center"></th>
                        <th className="px-4 py-2 w-16 text-center">N.º</th>
                        <th className="px-4 py-2">Descrição do Fato</th>
                        <th className="px-4 py-2 w-24 text-center">Pontos</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {groupFos.map(fo => {
                        const selected = isSelected(fo.id);
                        const isExpanded = expandedFoId === fo.id;
                        const needsTruncation = fo.description.length > 100;
                        const displayDescription = isExpanded || !needsTruncation 
                          ? fo.description 
                          : `${fo.description.substring(0, 100)}...`;

                        return (
                          <tr 
                            key={fo.id} 
                            onClick={() => toggleFoSelection(fo)}
                            className={`cursor-pointer transition-colors group ${
                              selected ? 'bg-[#233546]/5' : 'hover:bg-gray-50'
                            }`}
                          >
                            <td className="px-4 py-3 text-center">
                              {selected 
                                ? <CheckSquare className="w-5 h-5 text-[#233546]" /> 
                                : <Square className="w-5 h-5 text-gray-300 group-hover:text-gray-400" />
                              }
                            </td>
                            <td className="px-4 py-3 text-center font-mono text-sm text-gray-500 font-medium">
                               {fo.code.toString().padStart(2, '0')}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-700">
                               <div className="flex flex-col gap-1">
                                  <span className={selected ? 'font-medium text-[#233546]' : ''}>
                                    {displayDescription}
                                  </span>
                                  {needsTruncation && (
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setExpandedFoId(isExpanded ? null : fo.id);
                                      }}
                                      className="text-xs text-[#24485D] hover:underline flex items-center gap-1 self-start"
                                    >
                                      {isExpanded ? 'Ler menos' : 'Ler mais'}
                                    </button>
                                  )}
                               </div>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <span className={`inline-block font-bold px-2 py-1 rounded text-sm min-w-[3rem] ${
                                fo.points > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                              }`}>
                                {fo.points > 0 ? '+' : ''}{fo.points.toFixed(2)}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                 </table>
               </div>
             );
          })}

          {filteredFos.length === 0 && (
            <div className="text-center py-12">
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 font-medium">Nenhum fato observável encontrado.</p>
              <p className="text-sm text-gray-400">Tente buscar por outro termo.</p>
            </div>
          )}
          
          {/* Options Footer */}
          <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 flex items-start gap-3 mt-4">
            <AlertTriangle className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={notifyParents} 
                  onChange={(e) => setNotifyParents(e.target.checked)}
                  className="w-4 h-4 text-[#233546] rounded focus:ring-[#24485D]" 
                />
                <span className="text-sm font-medium text-[#233546]">Notificar responsáveis por E-mail</span>
              </label>
              <p className="text-xs text-gray-500 mt-1 pl-6">
                Envia um e-mail automático para o endereço cadastrado com os detalhes do fato e a pontuação atualizada.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-gray-100 flex justify-between items-center gap-3 bg-gray-50 rounded-b-2xl shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20">
          <div className="flex items-center gap-2">
             <div className="text-sm font-medium text-gray-500">Total Selecionado:</div>
             <div className={`text-lg font-bold ${totalPoints >= 0 ? "text-green-600" : "text-red-600"}`}>
               {totalPoints > 0 ? '+' : ''}{totalPoints.toFixed(2)} pts
             </div>
             <span className="text-gray-300 mx-2">|</span>
             <div className="text-sm text-gray-500">{selectedFos.length} itens</div>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={onClose}
              className="px-6 py-2.5 text-gray-700 font-medium hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSubmit}
              disabled={selectedFos.length === 0}
              className={`px-6 py-2.5 text-white font-medium rounded-lg shadow-sm transition-all flex items-center gap-2 ${
                selectedFos.length === 0
                  ? 'bg-gray-300 cursor-not-allowed' 
                  : 'bg-[#233546] hover:bg-[#24485D] hover:shadow-md'
              }`}
            >
              <Check className="w-4 h-4" />
              Confirmar ({selectedFos.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
