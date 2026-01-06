import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Users, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

const data = [
  { name: '8º A', creditos: 5.5 },
  { name: '8º B', creditos: 4.8 },
  { name: '9º A', creditos: 6.2 },
  { name: '1º A', creditos: 5.1 },
  { name: '1º B', creditos: 4.5 },
  { name: '2º A', creditos: 5.8 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          title="Total Alunos" 
          value="1,245" 
          icon={<Users className="w-6 h-6 text-blue-600" />} 
          trend="+12% este mês"
          trendColor="text-green-600"
        />
        <StatCard 
          title="Média de Créditos" 
          value="5.24" 
          icon={<TrendingUp className="w-6 h-6 text-green-600" />} 
          trend="Estável"
          trendColor="text-gray-500"
        />
        <StatCard 
          title="FOs Emitidos (Hoje)" 
          value="34" 
          icon={<AlertCircle className="w-6 h-6 text-orange-600" />} 
          trend="22 Positivos / 12 Negativos"
          trendColor="text-gray-500"
        />
        <StatCard 
          title="Alunos em Risco" 
          value="18" 
          icon={<TrendingDown className="w-6 h-6 text-red-600" />} 
          trend="Créditos < 3.0"
          trendColor="text-red-600"
        />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Média de Créditos por Turma</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 10]} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="creditos" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={50} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, trend, trendColor }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800 mt-1">{value}</h3>
      </div>
      <div className="p-2 bg-gray-50 rounded-lg">
        {icon}
      </div>
    </div>
    <p className={`text-sm font-medium ${trendColor}`}>{trend}</p>
  </div>
);