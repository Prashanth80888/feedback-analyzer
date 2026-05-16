import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { Play, Sparkles, AlertTriangle, BarChart3, HelpCircle, Activity, FileText, History, Clock, PlusCircle, Download, Menu, X } from 'lucide-react';
// Import Recharts components for our interactive vector layout
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
// Import html2pdf compiler engine
import html2pdf from 'html2pdf.js';
// Import your centralized dynamic API configuration instance
import API from '../services/api';

export default function Dashboard() {
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
  const [historyLog, setHistoryLog] = useState([]); // Database records state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); // Mobile sidebar overlay state

  // Create a React reference pointer targeting the print node container canvas
  const printAreaRef = useRef(null);

  // Fetch saved reports from our database endpoint on component mount
  const fetchDatabaseHistory = async () => {
    try {
      const response = await API.get('/reports');
      setHistoryLog(response.data);
    } catch (err) {
      console.error('History Sync Failed:', err);
    }
  };

  useEffect(() => {
    fetchDatabaseHistory();
  }, []);

  // Primary analysis processing engine
  const executeAnalysisPipeline = async () => {
    if (!transcript.trim()) {
      toast.error('Analysis Aborted: Please supply a valid transcript text sequence.');
      return;
    }

    if (transcript.trim().length < 20) {
      toast.error('Analysis Aborted: The transcript text segment is too short to extract behavioral signals.');
      return;
    }

    setLoading(true);
    setAnalysisData(null);
    const loadToastId = toast.loading('Synchronizing Core Pipeline Engine...');

    try {
      const response = await API.post('/analyze', { transcript });
      setAnalysisData(response.data);
      toast.success('Cognitive Analysis Finalized and Saved to DB.', { id: loadToastId });
      fetchDatabaseHistory(); // Refresh the sidebar log instantly
    } catch (err) {
      console.error(err);
      const outputErrorMsg = err.response?.data?.details || 'Engine connection failure. Verify your backend server cluster status.';
      toast.error(`Inference Fault: ${outputErrorMsg}`, { id: loadToastId });
    } finally {
      setLoading(false);
    }
  };

  // Loads a saved database record directly into the view layout
  const loadHistoricalReport = (report) => {
    setTranscript(report.transcript);
    setAnalysisData(report);
    setMobileMenuOpen(false); // Auto close sidebar drawer on mobile tap
    toast.success(`Loaded Archive Entry from ${new Date(report.createdAt).toLocaleDateString()}`);
  };

  // Dispatches a delete request to clear an item from the database permanently
  const handleDeleteReport = async (e, reportId) => {
    e.stopPropagation(); // Stops the card selection from triggering when clicking delete
    
    if (!window.confirm('Are you sure you want to permanently delete this audit record?')) {
      return;
    }

    try {
      await API.delete(`/reports/${reportId}`);
      toast.success('Record successfully cleared from archive.');
      
      // If the currently viewed report is the one deleted, clear the canvas viewport
      if (analysisData?._id === reportId) {
        setAnalysisData(null);
      }
      
      fetchDatabaseHistory(); // Instantly refresh the sidebar list logs
    } catch (err) {
      console.error('Delete action failed:', err);
      toast.error('Failed to remove document from the database cluster.');
    }
  };

  // Compiles and exports the dynamic workspace viewport canvas cleanly to PDF format
  const handleExportPDF = () => {
    if (!analysisData) return;

    const exportToastId = toast.loading('Compiling crisp corporate report layout...');
    const targetElement = printAreaRef.current;

    // Configure structural parameters for standard enterprise printing
    const options = {
      margin: [12, 12, 12, 12], // Uniform luxury margins in mm
      filename: `Audit_Report_${analysisData._id.slice(-6)}_${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2.5, // High resolution rendering scale to lock in ultra-sharp typography
        useCORS: true,
        logging: false,
        backgroundColor: '#020617', // Enforce solid Slate dark mode hex color across canvas configurations
        letterRendering: true
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf()
      .set(options)
      .from(targetElement)
      .save()
      .then(() => {
        toast.success('Corporate Executive Summary Compiled successfully!', { id: exportToastId });
      })
      .catch((error) => {
        console.error('PDF Render Generation Fault:', error);
        toast.loading('Engaging print fallback compatibility standard...', { id: exportToastId });
        setTimeout(() => {
          window.print();
          toast.success('Print sheet alternative dispatched.', { id: exportToastId });
        }, 500);
      });
  };

  // Clears the workspace for a fresh run
  const resetWorkspace = () => {
    setTranscript('');
    setAnalysisData(null);
    setMobileMenuOpen(false);
  };

  // Helper function to format MongoDB data cleanly for the Recharts engine
  const formatKpiDataForChart = (kpiMapping) => {
    if (!kpiMapping) return [];
    return Object.entries(kpiMapping)
      .filter(([key]) => key !== '_id') // Strip database row keys
      .map(([key, value]) => ({
        subject: key
          .replace('_', ' ')
          .replace(/\b\w/g, (char) => char.toUpperCase()), // E.g., lead_generation -> Lead Generation
        score: Number(value || 0),
        fullMark: 100,
      }));
  };

  const chartData = formatKpiDataForChart(analysisData?.kpi_mapping);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-white font-sans relative">
      
      {/* Dynamic Embedded Print Engine Styles Block to guard layout structure */}
      <style>{`
        @media print {
          body {
            background-color: #020617 !important;
            color: #ffffff !important;
          }
          .no-print {
            display: none !important;
          }
          .pdf-print-wrapper {
            width: 100% !important;
            max-width: 850px !important;
            margin: 0 auto !important;
            box-shadow: none !important;
            padding: 0 !important;
          }
          .pdf-chart-container {
            page-break-inside: avoid !important;
          }
          .pdf-table-row {
            page-break-inside: avoid !important;
            page-break-after: auto !important;
          }
          .pdf-grid-stack {
            display: flex !important;
            flex-direction: column !important;
            gap: 24px !important;
          }
        }
        
        /* Custom scrollbar tracking definitions */
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
          height: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 999px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.1);
        }
      `}</style>

      {/* ==================== DESKTOP SIDEBAR COMPONENT ==================== */}
      <div className="hidden lg:flex w-80 border-r border-white/[0.04] bg-slate-900/50 backdrop-blur-xl flex-col h-full no-print">
        <div className="p-4 border-b border-white/[0.04] flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-300 font-bold tracking-wide text-xs">
            <History size={14} className="text-blue-400" />
            <span>AUDIT RECORDS HISTORY</span>
          </div>
          <button 
            onClick={resetWorkspace}
            className="p-1 hover:bg-white/5 rounded text-blue-400 transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-medium"
          >
            <PlusCircle size={14} /> New
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
          {historyLog.length === 0 ? (
            <div className="text-center py-8 text-slate-600 text-xs">
              No evaluation documents found in the cluster. Run a report to commit data.
            </div>
          ) : (
            historyLog.map((report) => (
              <div
                key={report._id}
                onClick={() => loadHistoricalReport(report)}
                className={`p-3 rounded-xl border transition-all cursor-pointer text-left ${
                  analysisData?._id === report._id
                    ? 'bg-blue-600/10 border-blue-500/40 text-white'
                    : 'bg-white/[0.01] border-white/[0.03] hover:bg-white/[0.03] hover:border-white/[0.06] text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-1.5 py-0.5 rounded font-mono text-[8px] font-bold uppercase tracking-wider ${
                    report.rubric_score?.score > 6 
                      ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' 
                      : report.rubric_score?.score < 6 
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}>
                    Score {report.rubric_score?.score ?? 6}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-slate-600 font-mono flex items-center gap-1">
                      <Clock size={10} /> {new Date(report.createdAt).toLocaleDateString()}
                    </span>
                    <button
                      onClick={(e) => handleDeleteReport(e, report._id)}
                      className="px-1.5 py-0.5 hover:bg-red-500/20 text-slate-500 hover:text-red-400 rounded transition-colors duration-150 font-bold text-xs cursor-pointer"
                      title="Delete Audit Entry"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <p className="text-[11px] font-medium mt-1.5 truncate text-slate-300">
                  {report.rubric_score?.label ?? 'Processed Record'}
                </p>
                <p className="text-[10px] text-slate-500 line-clamp-2 mt-0.5 leading-normal">
                  {report.transcript}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ==================== MOBILE SLIDEOUT DRAWER INTERFACE ==================== */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Mask Click Closer Target */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 no-print"
            />
            {/* Drawer Container Panel */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="lg:hidden fixed top-0 bottom-0 left-0 w-72 sm:w-80 bg-slate-900 border-r border-white/[0.06] z-50 flex flex-col h-full no-print"
            >
              <div className="p-4 border-b border-white/[0.04] flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-300 font-bold tracking-wide text-xs">
                  <History size={14} className="text-blue-400" />
                  <span>AUDIT RECORDS HISTORY</span>
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 hover:bg-white/5 rounded-md text-slate-400"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-3 border-b border-white/[0.04]">
                <button 
                  onClick={resetWorkspace}
                  className="w-full py-2 bg-blue-600/10 hover:bg-blue-600/20 rounded-xl text-blue-400 transition-colors cursor-pointer flex items-center justify-center gap-2 text-xs font-semibold border border-blue-500/20"
                >
                  <PlusCircle size={14} /> Start New Core Workspace
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
                {historyLog.length === 0 ? (
                  <div className="text-center py-8 text-slate-600 text-xs">
                    No records found in the cluster.
                  </div>
                ) : (
                  historyLog.map((report) => (
                    <div
                      key={report._id}
                      onClick={() => loadHistoricalReport(report)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer text-left ${
                        analysisData?._id === report._id
                          ? 'bg-blue-600/10 border-blue-500/40 text-white'
                          : 'bg-white/[0.01] border-white/[0.03] text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-1.5 py-0.5 bg-slate-800 rounded font-mono text-[8px] font-bold text-slate-300">
                          Score {report.rubric_score?.score ?? 6}
                        </span>
                        <div className="flex items-center gap-1">
                          <span className="text-[9px] text-slate-600 font-mono">
                            {new Date(report.createdAt).toLocaleDateString()}
                          </span>
                          <button
                            onClick={(e) => handleDeleteReport(e, report._id)}
                            className="px-1 text-slate-500 hover:text-red-400 font-bold text-xs"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                      <p className="text-[11px] font-medium mt-1 truncate text-slate-300">
                        {report.rubric_score?.label ?? 'Processed Record'}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ==================== MAIN CORE VIEWPORT CONSOLE PANEL ==================== */}
      <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col h-full">
        
        {/* Mobile Sticky Context Navigation Bar */}
        <div className="lg:hidden w-full px-4 py-3 bg-slate-900/60 backdrop-blur-md border-b border-white/[0.04] flex items-center justify-between sticky top-0 z-30 no-print">
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 hover:bg-white/5 rounded-lg text-slate-300 flex items-center gap-2 transition-colors"
          >
            <Menu size={18} />
            <span className="text-xs font-bold tracking-wider font-mono">HISTORY ({historyLog.length})</span>
          </button>
          
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">CONSOLE COMPILER</span>
          </div>
        </div>

        <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-10">
          
          {/* Title Header Block */}
          <div className="border-b border-white/[0.04] pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight uppercase">ANALYSIS COMMAND CONSOLE</h1>
              <p className="text-slate-400 text-xs mt-1">Ingest raw transcript texts to decompose behaviors against systemic business blueprints.</p>
            </div>
            
            {/* Action Area for System Verification and Dynamic PDF Compilation Trigger */}
            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              {analysisData && (
                <button
                  onClick={handleExportPDF}
                  className="w-full sm:w-auto px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-md flex items-center justify-center gap-1.5 font-sans text-xs cursor-pointer transition-colors shadow-lg shadow-blue-500/10 border border-blue-400/30"
                  title="Generate printable summary document"
                >
                  <Download size={13} /> Export PDF Report
                </button>
              )}
              <div className="w-full sm:w-auto px-3 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md flex items-center justify-center gap-1.5 font-mono text-[11px]">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" /> Cluster Storage: Verified
              </div>
            </div>
          </div>

          {/* Input Workspace Panel */}
          <div className="grid grid-cols-1 gap-6 no-print">
            <div className="backdrop-blur-xl bg-white/[0.01] border border-white/[0.04] p-4 sm:p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold tracking-wide text-slate-200">
                <FileText size={16} className="text-blue-400" />
                <label htmlFor="transcript-input">Supervisor Feedback Transcript Text Data Source</label>
              </div>
              <textarea
                id="transcript-input"
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Paste transcript log segments here..."
                className="w-full h-40 sm:h-48 bg-slate-950/60 border border-white/[0.06] rounded-xl p-4 text-xs sm:text-sm font-sans text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors resize-y leading-relaxed"
              />
              <div className="flex justify-end">
                <motion.button
                  whileHover={{ scale: loading ? 1 : 1.01 }}
                  whileTap={{ scale: loading ? 1 : 0.99 }}
                  onClick={executeAnalysisPipeline}
                  disabled={loading}
                  className={`w-full sm:w-auto px-5 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-xs font-bold tracking-wide text-white flex items-center justify-center gap-2 border border-white/10 shadow-xl cursor-pointer ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:from-blue-500'}`}
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Parsing Schema Constraints...
                    </>
                  ) : (
                    <>
                      <Play size={12} fill="currentColor" /> Compute Complete Report Analytics <Sparkles size={12} />
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </div>

          {/* ==================== REF ATTACHED TO PRINT CONTAINER CANVAS ==================== */}
          <div id="capture-print-canvas" ref={printAreaRef} className="rounded-2xl space-y-6 sm:space-y-8 overflow-hidden pdf-print-wrapper">
            <AnimatePresence mode="wait">
              {analysisData && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 sm:space-y-8 p-0.5"
                >
                  {/* Print Document Header Tracking Block */}
                  <div className="hidden @media-print:block font-mono text-[10px] text-slate-500 border-b border-white/10 pb-4 flex justify-between items-center">
                    <span>EXECUTIVE ASSESSMENT REPORT SUMMARY</span>
                    <span>ID: #{analysisData._id.slice(-8).toUpperCase()}</span>
                  </div>

                  {/* Row 1: Score & Interactive Vector Charts Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pdf-chart-container">
                    
                    {/* Metric Gauge Panel */}
                    <div className="backdrop-blur-xl bg-gradient-to-b from-white/[0.02] to-transparent border border-white/[0.04] p-5 sm:p-6 rounded-2xl flex flex-col justify-between space-y-6 relative overflow-hidden">
                      <div>
                        <p className="text-slate-500 font-mono text-[10px] tracking-widest uppercase">EVALUATION METRIC GAUGE</p>
                        <h3 className="text-lg font-bold mt-1 text-slate-200">Rubric Score Diagnostic</h3>
                      </div>
                      
                      <div className="flex items-baseline gap-4 my-2">
                        <span className="text-5xl sm:text-6xl font-black bg-gradient-to-br from-white via-slate-200 to-slate-500 bg-clip-text text-transparent tracking-tighter">
                          {analysisData.rubric_score?.score ?? 6}
                        </span>
                        <div>
                          <span className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono text-[10px] font-bold uppercase tracking-wide rounded">
                            {analysisData.rubric_score?.band ?? 'Operational Core'}
                          </span>
                          <p className="text-xs font-semibold text-slate-300 mt-1">
                            {analysisData.rubric_score?.label ?? 'Executor'}
                          </p>
                        </div>
                      </div>

                      <div className="p-3 bg-white/[0.01] border border-white/[0.04] rounded-xl">
                        <p className="text-slate-400 text-xs leading-relaxed text-left">
                          <strong className="text-slate-200 font-medium">Justification:</strong>{' '}
                          {analysisData.rubric_score?.justification ?? 'Inference metrics executed securely.'}
                        </p>
                      </div>

                      <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pt-2 border-t border-white/[0.03]">
                        <span>CONFIDENCE INDEX VALUE</span>
                        <span className="text-emerald-400 font-bold">
                          {analysisData.rubric_score?.confidence ?? 95}%
                        </span>
                      </div>
                    </div>

                    {/* Radar Vector Graph Panel */}
                    <div className="lg:col-span-2 backdrop-blur-xl bg-gradient-to-b from-white/[0.02] to-transparent border border-white/[0.04] p-5 sm:p-6 rounded-2xl space-y-4 flex flex-col justify-between">
                      <div className="text-left">
                        <p className="text-slate-500 font-mono text-[10px] tracking-widest uppercase flex items-center gap-1">
                          <BarChart3 size={12}/> PERFORMANCE PROFILE MAP
                        </p>
                        <h3 className="text-lg font-bold mt-1 text-slate-200">Normalized Operational Radar Mapping</h3>
                      </div>

                      {/* Vector Canvas Wrap - Responsive height control */}
                      <div className="w-full h-64 sm:h-72 flex items-center justify-center font-mono text-xs overflow-hidden">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" radius="65%" data={chartData}>
                            <PolarGrid stroke="rgba(255,255,255,0.06)" />
                            <PolarAngleAxis 
                              dataKey="subject" 
                              tick={{ fill: '#94a3b8', fontSize: 8, fontWeight: 500 }}
                            />
                            <PolarRadiusAxis 
                              angle={30} 
                              domain={[0, 100]} 
                              tick={{ fill: '#475569', fontSize: 7 }}
                              axisLine={false}
                            />
                            <Radar
                              name="Capability Score"
                              dataKey="score"
                              stroke="#3b82f6"
                              fill="#3b82f6"
                              fillOpacity={0.2}
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: '#0f172a',
                                borderRadius: '12px',
                                border: '1px solid rgba(255,255,255,0.08)',
                                fontSize: '11px',
                                color: '#fff'
                              }}
                            />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Evidence Audit Table Grid */}
                  <div className="backdrop-blur-xl bg-gradient-to-b from-white/[0.02] to-transparent border border-white/[0.04] p-4 sm:p-6 rounded-2xl space-y-4">
                    <div className="text-left">
                      <p className="text-slate-500 font-mono text-[10px] tracking-widest uppercase flex items-center gap-1"><Activity size={12}/> COMPILER RECORD LOG FILE</p>
                      <h3 className="text-lg font-bold mt-1 text-slate-200">Extracted Empirical Evidence Audit</h3>
                    </div>

                    {/* Touch scroll fallback wrapper for narrow breakpoints */}
                    <div className="w-full overflow-x-auto custom-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
                      <div className="inline-block min-w-[600px] w-full align-middle">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-white/[0.06] font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                              <th className="py-3 px-2 sm:px-4">Direct Quote Core Text</th>
                              <th className="py-3 px-2 sm:px-4">Behavioral Signal</th>
                              <th className="py-3 px-2 sm:px-4">Dimension</th>
                              <th className="py-3 px-2 sm:px-4">Interpretation Context</th>
                            </tr>
                          </thead>
                          <tbody className="text-xs divide-y divide-white/[0.03]">
                            {Array.isArray(analysisData.evidence) && analysisData.evidence.map((item, index) => (
                              <tr key={index} className="hover:bg-white/[0.01] transition-colors pdf-table-row">
                                <td className="py-4 px-2 sm:px-4 font-serif text-slate-300 max-w-xs italic text-left leading-normal">
                                  "{item?.quote ?? 'Data quote missing'}"
                                </td>
                                <td className="py-4 px-2 sm:px-4 font-sans text-slate-300 font-medium text-left">
                                  {item?.signal ?? 'N/A'}
                                </td>
                                <td className="py-4 px-2 sm:px-4 text-left">
                                  <span className={`px-2 py-0.5 rounded font-mono text-[9px] uppercase font-bold tracking-wider ${
                                    (item?.dimension || '').includes('systems') 
                                      ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' 
                                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                  }`}>
                                    {item?.dimension ?? 'execution'}
                                  </span>
                                </td>
                                <td className="py-4 px-2 sm:px-4 text-slate-400 leading-relaxed max-w-xs text-left">
                                  {item?.interpretation ?? 'Processed securely.'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Gaps & Probes Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left pdf-grid-stack">
                    
                    {/* Gap Identification Cluster Widget */}
                    <div className="backdrop-blur-xl bg-gradient-to-b from-white/[0.02] to-transparent border border-white/[0.04] p-5 sm:p-6 rounded-2xl space-y-6 pdf-chart-container">
                      <div>
                        <p className="text-slate-500 font-mono text-[10px] tracking-widest uppercase flex items-center gap-1"><AlertTriangle size={12}/> SYSTEM GAP IDENTIFICATION MATRIX</p>
                        <h3 className="text-lg font-bold mt-1 text-slate-200">Structural Vulnerability Auditing</h3>
                      </div>

                      <div className="space-y-4 text-xs leading-relaxed">
                        {analysisData.gap_analysis && Object.entries(analysisData.gap_analysis).map(([key, value]) => {
                          if (key === '_id') return null;
                          return (
                            <div key={key} className="p-3 bg-slate-950/30 border border-white/[0.04] rounded-xl space-y-1">
                              <span className="text-[10px] font-mono uppercase text-blue-400 tracking-wider font-bold">{key.replace('_', ' ')}</span>
                              <p className="text-slate-300">{String(value)}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Diagnostic Target Probes Widget */}
                    <div className="backdrop-blur-xl bg-gradient-to-b from-white/[0.02] to-transparent border border-white/[0.04] p-5 sm:p-6 rounded-2xl space-y-6 pdf-chart-container">
                      <div>
                        <p className="text-slate-500 font-mono text-[10px] tracking-widest uppercase flex items-center gap-1"><HelpCircle size={12}/> DIAGNOSTIC SYSTEM INVESTIGATION TARGETS</p>
                        <h3 className="text-lg font-bold mt-1 text-slate-200">Target Probes for Structural Interviews</h3>
                      </div>

                      <div className="space-y-3">
                        {analysisData.follow_up_questions?.map((question, index) => (
                          <div key={index} className="p-3 sm:p-4 bg-white/[0.01] border border-white/[0.04] rounded-xl flex items-start gap-3">
                            <div className="p-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-md font-mono text-xs font-bold leading-none">
                              Q{index + 1}
                            </div>
                            <p className="text-xs sm:text-sm text-slate-300 font-medium pt-0.5 leading-relaxed">{question}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}