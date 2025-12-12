import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFetchData } from '../hooks/useFetchData';
import type { InsightsData } from '../types';
import { Layout } from '../components/common/Layout';
import { Card } from '../components/common/Card';
import { TrendChart } from '../components/visuals/TrendChart';
import { ArrowLeft, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export const InsightScreen: React.FC = () => {
  const navigate = useNavigate();
  const { data, loading, error } = useFetchData<InsightsData>('/insights');

  if (loading) return <Layout><div className="flex justify-center p-20"><div className="animate-pulse text-slate-400 font-medium">Loading insights...</div></div></Layout>;
  if (error) return <Layout><div className="bg-red-50 text-red-600 p-4 rounded-lg">Error: {error}</div></Layout>;
  if (!data) return null;

  const getTrendConfig = (type: string) => {
    switch (type) {
      case 'positive': return { icon: <TrendingUp className="w-5 h-5" />, color: 'text-emerald-600 bg-emerald-100/50' };
      case 'negative': return { icon: <TrendingDown className="w-5 h-5" />, color: 'text-rose-600 bg-rose-100/50' };
      default: return { icon: <Minus className="w-5 h-5" />, color: 'text-slate-600 bg-slate-100' };
    }
  };

  return (
    <Layout>
      <button 
        onClick={() => navigate('/overview')}
        className="group flex items-center text-slate-500 hover:text-slate-800 transition-colors mb-6 text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Overview
      </button>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 leading-tight">
          {data.headline}
        </h1>
        <p className="text-slate-500 mt-2">Automated analysis based on last 6 months of data.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {data.insightBlocks.map((block, index) => {
          const config = getTrendConfig(block.type);
          return (
            <Card key={index} className="flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                {block.title}
              </span>
              <div className="flex items-end justify-between mt-4">
                <span className="text-3xl font-bold text-slate-800 tracking-tight">{block.value}</span>
                <div className={`p-2 rounded-xl ${config.color}`}>
                  {config.icon}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card title="Retention Trend Analysis">
        <div className="mt-2">
           <TrendChart data={data.chartData} />
        </div>
      </Card>
    </Layout>
  );
};