import React, { useState } from 'react';
import { researchTopic } from './api/client';
import StatusDisplay from './components/StatusDisplay';
import ResearchResult from './components/ResearchResult';
import { Sparkles, Search, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [topic, setTopic] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, completed, error
  const [currentStep, setCurrentStep] = useState('research');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const simulateProgress = () => {
    const steps = ['research', 'analysis', 'writing', 'completed'];
    let current = 0;

    // We can't know exactly when backend switches, so we simulate progress
    // processing is actually done in one await call.
    const interval = setInterval(() => {
      current += 1;
      if (current < steps.length - 1) { // Don't go to completed until we actually have data
        setCurrentStep(steps[current]);
      }
    }, 4000); // Change step every 4 seconds roughly

    return interval;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setStatus('loading');
    setResult(null);
    setError(null);
    setCurrentStep('research');

    const intervalId = simulateProgress();

    try {
      const data = await researchTopic(topic);
      clearInterval(intervalId);
      setCurrentStep('completed');
      setResult(data);
      setStatus('completed');
    } catch (err) {
      clearInterval(intervalId);
      setError(err.response?.data?.detail || 'Failed to generate report. Please try again.');
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 pb-20">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <BrainCircuit size={24} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              AI Research Agent
            </h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6"
          >
            <Sparkles size={16} />
            <span>Powered by Multi-Agent AI</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Deep Research on Any Topic
          </h2>
          <p className="text-base md:text-lg text-gray-500">
            Deploy autonomous agents to research, analyze, and write comprehensive reports for you in seconds.
          </p>
        </div>

        {/* Search Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-2xl mx-auto mb-16 px-4"
        >
          <form onSubmit={handleSubmit} className="relative group w-full">
            <div className={`absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 ${status === 'loading' ? 'animate-pulse' : ''}`}></div>
            <div className="relative bg-white rounded-xl shadow-xl p-2 flex flex-col md:flex-row items-stretch md:items-center gap-2 ring-1 ring-gray-100">
              <div className="flex items-center flex-1 px-2">
                <Search className="ml-2 text-gray-400 shrink-0" size={20} />
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="What would you like to research?"
                  className="w-full px-3 py-3 outline-none text-base md:text-lg text-gray-800 placeholder:text-gray-400 bg-transparent"
                  disabled={status === 'loading'}
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading' || !topic.trim()}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-200"
              >
                {status === 'loading' ? 'Researching...' : 'Start Research'}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Status & Results */}
        {status === 'loading' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <StatusDisplay currentStep={currentStep} />
          </motion.div>
        )}

        {status === 'error' && (
          <div className="max-w-2xl mx-auto bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-center">
            {error}
          </div>
        )}

        {status === 'completed' && result && (
          <ResearchResult data={result} />
        )}
      </main>
    </div>
  );
}

export default App;
