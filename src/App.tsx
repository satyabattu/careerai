import React, { useState, useEffect } from 'react';
import { 
  Search, MapPin, Briefcase, ExternalLink, Star, X, 
  CheckCircle2, AlertCircle, Sparkles, Filter, ArrowRight, 
  Sun, Moon, Zap, FileText, Upload, ShieldAlert, BrainCircuit,
  TrendingUp, BookOpen, Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeResume, matchJob, ResumeAnalysis, JobMatchResult } from './services/geminiService';
import { Job, ResumeData } from './types';
import Markdown from 'react-markdown';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark as requested
  const [resumeText, setResumeText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isMatching, setIsMatching] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await fetch('/api/jobs');
      const data = await response.json();
      setJobs(data);
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
    } finally {
      setIsLoadingJobs(false);
    }
  };

  const handleAnalyzeResume = async () => {
    if (!resumeText.trim()) return;
    setIsAnalyzing(true);
    try {
      const analysis = await analyzeResume(resumeText);
      setResumeData({ ...analysis, rawText: resumeText });
      
      // Automatically trigger matching for all jobs
      await matchAllJobs(analysis);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const matchAllJobs = async (analysis: ResumeAnalysis) => {
    setIsMatching(true);
    try {
      const updatedJobs = await Promise.all(
        jobs.map(async (job) => {
          const match = await matchJob(analysis, job.description);
          return { ...job, matchResult: match };
        })
      );
      setJobs(updatedJobs);
    } catch (error) {
      console.error('Matching failed:', error);
    } finally {
      setIsMatching(false);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLocation = 
      !locationFilter || 
      job.location.toLowerCase().includes(locationFilter.toLowerCase());

    return matchesSearch && matchesLocation;
  }).sort((a, b) => (b.matchResult?.score || 0) - (a.matchResult?.score || 0));

  const getRandomGradient = (id: string) => {
    const gradients = [
      'from-emerald-500 to-blue-500',
      'from-violet-500 to-fuchsia-500',
      'from-orange-500 to-rose-500',
      'from-blue-500 to-indigo-500',
    ];
    const index = parseInt(id) % gradients.length;
    return gradients[index] || gradients[0];
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 font-sans selection:bg-emerald-100 dark:selection:bg-emerald-900 selection:text-emerald-900 dark:selection:text-emerald-100 transition-colors duration-300">
      {/* Navigation */}
      <nav className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <BrainCircuit className="text-white w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-blue-500">CareerAI</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all active:scale-95 border border-transparent dark:border-slate-800"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-2" />
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
              <span className="hidden sm:inline">Welcome, Candidate</span>
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-500 font-bold">
                S
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero & Resume Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold uppercase tracking-wider mb-6 border border-emerald-500/20">
                  <Sparkles className="w-3 h-3" />
                  Intelligent Career Assistant
                </span>
                <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
                  Unlock Your <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Career Potential</span>
                </h1>
                <p className="text-lg text-slate-500 dark:text-slate-400 max-w-lg mb-8">
                  Upload your resume and let our AI analyze your skills, detect gaps, and find the perfect job matches with precision.
                </p>
              </motion.div>

              {resumeData && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold">Resume Analyzed</h3>
                        <p className="text-xs text-slate-500">{resumeData.skills.length} skills extracted</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => { setResumeData(null); setResumeText(''); setJobs(jobs.map(j => ({ ...j, matchResult: undefined }))); }}
                      className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors text-slate-400 hover:text-rose-500"
                      title="Clear Analysis"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.slice(0, 8).map(skill => (
                      <span key={skill} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                    {resumeData.skills.length > 8 && (
                      <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-lg text-xs font-medium">
                        +{resumeData.skills.length - 8} more
                      </span>
                    )}
                  </div>
                </motion.div>
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 blur-3xl -z-10 rounded-full" />
              <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-slate-200 dark:border-slate-800 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold">Resume Analysis</h2>
                </div>

                <textarea
                  className="w-full h-48 p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all mb-6 resize-none"
                  placeholder="Paste your resume text here or describe your experience..."
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                />

                <button
                  onClick={handleAnalyzeResume}
                  disabled={isAnalyzing || !resumeText.trim()}
                  className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-400 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing Resume...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5 fill-white" />
                      Analyze & Find Jobs
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-1 relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors w-5 h-5" />
            <input
              type="text"
              placeholder="Search jobs, companies, or keywords..."
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none text-slate-900 dark:text-white transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="w-full md:w-64 relative group">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors w-5 h-5" />
            <input
              type="text"
              placeholder="Location"
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none text-slate-900 dark:text-white transition-all shadow-sm"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            />
          </div>
        </div>

        {/* Job Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
                Recommended for You
              </h2>
              {isMatching && (
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-500 animate-pulse">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  AI Matching in progress...
                </div>
              )}
            </div>

            {isLoadingJobs ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-10 h-10 text-emerald-500 animate-spin mb-4" />
                <p className="text-slate-500">Loading opportunities...</p>
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {filteredJobs.map((job) => (
                  <motion.div
                    key={job.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`group relative bg-white dark:bg-slate-900 p-8 rounded-[32px] border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all cursor-pointer shadow-sm hover:shadow-xl ${selectedJob?.id === job.id ? 'ring-2 ring-emerald-500' : ''}`}
                    onClick={() => setSelectedJob(job)}
                  >
                    <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded text-[10px] font-black uppercase tracking-widest">
                            {job.type}
                          </span>
                          {job.matchResult?.isScam && (
                            <span className="px-2 py-1 bg-rose-500/10 text-rose-500 rounded text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                              <ShieldAlert className="w-3 h-3" />
                              Suspicious
                            </span>
                          )}
                        </div>
                        <h3 className="text-2xl font-bold mb-1 group-hover:text-emerald-500 transition-colors">
                          {job.title}
                        </h3>
                        <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 font-medium text-sm">
                          <span className="text-slate-900 dark:text-slate-200">{job.company}</span>
                          <span className="w-1 h-1 bg-slate-300 dark:bg-slate-700 rounded-full" />
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </div>
                        </div>
                      </div>

                      {job.matchResult && (
                        <div className="flex flex-col items-end gap-2">
                          <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Match Score</div>
                          <div className="flex items-center gap-3">
                            <div className="w-24 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                                style={{ width: `${job.matchResult.score}%` }}
                              />
                            </div>
                            <span className="text-lg font-black text-emerald-500">
                              {job.matchResult.score}%
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {job.matchResult?.matchingSkills.slice(0, 5).map(skill => (
                        <span key={skill} className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-xs font-bold border border-emerald-500/20">
                          {skill}
                        </span>
                      ))}
                      {job.matchResult?.missingSkills.slice(0, 3).map(skill => (
                        <span key={skill} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-full text-xs font-bold">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          {/* Insights Panel */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <AnimatePresence mode="wait">
                {selectedJob ? (
                  <motion.div
                    key={selectedJob.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-white dark:bg-slate-900 p-8 rounded-[32px] border border-slate-200 dark:border-slate-800 shadow-xl"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-xl font-bold">Job Insights</h2>
                      <button onClick={() => setSelectedJob(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4" />
                        Trust Analysis
                      </h3>
                      {selectedJob.matchResult?.isScam ? (
                        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500">
                          <p className="text-sm font-bold mb-1">Potential Scam Detected</p>
                          <p className="text-xs opacity-80">{selectedJob.matchResult.scamReason}</p>
                        </div>
                      ) : (
                        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" />
                          <span className="text-sm font-bold">Verified Listing</span>
                        </div>
                      )}
                    </div>

                    <div className="mb-8">
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        Skill Gaps
                      </h3>
                      <div className="space-y-3">
                        {selectedJob.matchResult?.missingSkills.map(skill => (
                          <div key={skill} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                            <span className="text-sm font-medium">{skill}</span>
                            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">Required</span>
                          </div>
                        ))}
                        {(!selectedJob.matchResult || selectedJob.matchResult.missingSkills.length === 0) && (
                          <p className="text-sm text-slate-500 italic">No major skill gaps detected!</p>
                        )}
                      </div>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Learning Path
                      </h3>
                      <ul className="space-y-3">
                        {selectedJob.matchResult?.learningPath.map((step, i) => (
                          <li key={i} className="flex gap-3 text-sm text-slate-600 dark:text-slate-400">
                            <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500 flex-shrink-0 flex items-center justify-center text-[10px] font-bold">
                              {i + 1}
                            </div>
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2">
                      Apply for this Role
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                ) : (
                  <div className="bg-emerald-500 p-8 rounded-[32px] text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-48 h-48 bg-white/10 blur-3xl rounded-full" />
                    <Sparkles className="w-10 h-10 mb-6 opacity-50" />
                    <h2 className="text-2xl font-bold mb-4">AI Career Coach</h2>
                    <p className="text-emerald-50 opacity-90 mb-8 leading-relaxed">
                      Select a job listing to see detailed AI-powered insights, skill gap analysis, and personalized learning paths.
                    </p>
                    <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                      <p className="text-xs font-medium italic">
                        "Your resume shows strong Python skills, but adding Docker could increase your match score for 40% of these roles."
                      </p>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
