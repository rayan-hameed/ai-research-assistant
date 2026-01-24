import React from 'react';
import ReactMarkdown from 'react-markdown';
import { ExternalLink, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const ResearchResult = ({ data }) => {
    if (!data) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-8"
        >
            <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 md:p-6 text-white">
                    <div className="flex items-center gap-3 mb-2 opacity-90">
                        <FileText size={20} />
                        <span className="text-sm font-medium uppercase tracking-wider">Comprehensive Report</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold">{data.topic}</h2>
                </div>

                <div className="p-4 md:p-8 prose prose-blue max-w-none prose-sm md:prose-base">
                    <ReactMarkdown>{data.final_report}</ReactMarkdown>
                </div>
            </div>

            {data.sources && data.sources.length > 0 && (
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <ExternalLink size={20} />
                        Sources
                    </h3>
                    <div className="grid gap-3">
                        {data.sources.map((source, idx) => (
                            <a
                                key={idx}
                                href={source}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center p-3 rounded-lg bg-gray-50 hover:bg-blue-50 hover:text-blue-600 transition-colors border border-gray-100"
                            >
                                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm mr-3 text-xs font-bold text-gray-400">
                                    {idx + 1}
                                </div>
                                <span className="truncate flex-1">{source}</span>
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default ResearchResult;
