import React from 'react';
import { 
  Activity, 
  Server, 
  Database, 
  GitBranch, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Cpu, 
  ShieldAlert,
  Zap
} from 'lucide-react';
import { SystemMetrics } from '../types';

interface SystemHealthDashboardProps {
  metrics: SystemMetrics;
}

export const SystemHealthDashboard: React.FC<SystemHealthDashboardProps> = ({ metrics }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <Activity className="w-6 h-6 text-amber-400" />
            <h1 className="text-2xl font-black tracking-tight">Real-Time Infrastructure & CI/CD Telemetry</h1>
          </div>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Low-latency cluster monitoring, horizontal database partitioning health, Stripe PCI compliance validation, and automated CI/CD pipeline deployments.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="bg-slate-900 border border-slate-700 px-4 py-2 rounded-xl text-center">
            <div className="text-[10px] text-slate-400 font-bold uppercase">Avg Query Latency</div>
            <div className="text-xl font-black text-amber-400">{metrics.currentLatencyMs} ms</div>
          </div>

          <div className="bg-emerald-950 border border-emerald-500/40 px-4 py-2 rounded-xl text-center">
            <div className="text-[10px] text-emerald-300 font-bold uppercase">Cluster Uptime</div>
            <div className="text-xl font-black text-emerald-400">{metrics.uptimePercent}%</div>
          </div>
        </div>
      </div>

      {/* Edge Server Cluster Latencies */}
      <div className="space-y-3">
        <h2 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider flex items-center space-x-2">
          <Server className="w-4 h-4 text-emerald-500" />
          <span>Global Server Edge Nodes & Response Latency</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.activeNodes.map((node, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-900 dark:text-white">{node.city}</span>
                <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{node.status}</span>
                </span>
              </div>
              <div className="text-xs text-slate-500">{node.region}</div>
              <div className="text-xl font-black text-slate-800 dark:text-slate-100 flex items-baseline space-x-1">
                <span>{node.latencyMs}</span>
                <span className="text-xs font-normal text-slate-400">ms ping</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Database Partitioning & CI/CD Pipelines Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Horizontal Partitioning Health */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h2 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
            <Database className="w-4 h-4 text-emerald-500" />
            <span>Modular Expansion & Database Partitioning</span>
          </h2>

          <div className="space-y-3">
            {metrics.dbPartitionStatus.map((part, idx) => (
              <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/80 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-slate-900 dark:text-white truncate max-w-[220px]">
                    {part.table}
                  </span>
                  <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">
                    {part.queryLatencyMs} ms query
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Strategy: {part.partitionStrategy}</span>
                  <span>{part.rowCount.toLocaleString()} indexed records</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Automated CI/CD Pipelines */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h2 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
            <GitBranch className="w-4 h-4 text-emerald-500" />
            <span>Automated CI/CD Release Pipeline Status</span>
          </h2>

          <div className="space-y-3">
            {metrics.ciCdPipeline.map((pipe, idx) => (
              <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/80 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <div>
                    <div className="font-bold text-xs text-slate-900 dark:text-white">{pipe.stage}</div>
                    <div className="text-[10px] text-slate-400">Duration: {pipe.duration}</div>
                  </div>
                </div>

                <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-extrabold text-[10px] px-2 py-0.5 rounded uppercase">
                  {pipe.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Real-time System Error & Anomaly Logs */}
      <div className="bg-slate-950 p-6 rounded-2xl text-slate-200 border border-slate-800 shadow-xl space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center space-x-2 font-sans font-bold text-slate-100">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Live System Telemetry & Alerting Stream</span>
          </div>
          <span className="text-[10px] text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2 py-0.5 rounded">
            Monitoring Zero Anomalies
          </span>
        </div>

        <div className="space-y-1.5 max-h-48 overflow-y-auto pt-1">
          {metrics.recentErrorLogs.map((log) => (
            <div key={log.id} className="flex items-start space-x-3 text-[11px]">
              <span className="text-slate-500">{log.timestamp}</span>
              <span className={log.level === 'WARN' ? 'text-amber-400 font-bold' : 'text-sky-400 font-bold'}>
                [{log.level}]
              </span>
              <span className="text-emerald-300 font-semibold">[{log.service}]</span>
              <span className="text-slate-300">{log.message}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
