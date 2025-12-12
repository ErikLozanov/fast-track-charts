import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFetchData } from '../hooks/useFetchData';
import type { OverviewData } from '../types/index';
import { Layout } from '../components/common/Layout';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { ScoreRadial } from '../components/visuals/ScoreRadial';
import { ArrowRight, Activity } from 'lucide-react';

export const OverviewScreen: React.FC = () => {
  const navigate = useNavigate();
  const { data, loading, error } = useFetchData<OverviewData>('/overview');

  if (loading) return <Layout><div className="flex justify-center p-20"><div className="animate-pulse text-slate-400 font-medium">Analyzing data...</div></div></Layout>;
  if (error) return <Layout><div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-100">Connection Error: {error}</div></Layout>;
  if (!data) return null;

  return (
    <Layout>
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Executive Diagnostic</h1>
          <p className="text-slate-500 mt-1 flex items-center gap-2">
            <Activity className="w-4 h-4" /> Real-time Analysis • Q3 2025
          </p>
        </div>
      </div>

      <Card className="relative overflow-hidden border-l-4 border-l-blue-600">
        <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
          <div className="w-32 h-32 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
          <div className="flex-shrink-0 transform scale-110">
            <ScoreRadial score={data.score} />
          </div>

          <div className="flex-1 w-full space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <Badge status={data.status} />
                <h2 className="text-xl font-bold text-slate-800 mt-2">{data.sectionTitle}</h2>
                <p className="text-slate-500 text-sm mt-1">{data.benchmark}</p>
              </div>
            </div>

            <div className="h-px bg-slate-100 w-full" />

            <div className="flex justify-between items-center pt-2">
              <div className="flex gap-1">
              </div>
              <button 
                onClick={() => navigate('/insights')}
                className="group flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-full"
              >
                View Deep Dive 
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </Card>
    </Layout>
  );
};