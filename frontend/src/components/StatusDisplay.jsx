import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Loader2 } from 'lucide-react';

const steps = [
    { id: 'research', label: 'Researching Topic' },
    { id: 'analysis', label: 'Analyzing Data' },
    { id: 'writing', label: 'Drafting Report' },
    { id: 'completed', label: 'Finalizing' },
];

const StatusDisplay = ({ currentStep }) => {
    return (
        <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-6 text-center sm:text-left">Agent Workflow Status</h3>
            <div className="relative flex flex-col sm:flex-row justify-between gap-6 sm:gap-0">
                {/* Progress Bar Background (only visible on desktop) */}
                <div className="hidden sm:block absolute top-[20px] left-0 w-full h-1 bg-gray-100 rounded-full -z-10" />

                {/* Active Progress Bar (only visible on desktop) */}
                <motion.div
                    className="hidden sm:block absolute top-[20px] left-0 h-1 bg-blue-500 rounded-full -z-10 transition-all duration-500"
                    style={{ width: `${((steps.findIndex(s => s.id === currentStep) + 1) / steps.length) * 100}%` }}
                />

                {steps.map((step, index) => {
                    const isActive = step.id === currentStep;
                    const isCompleted = steps.findIndex(s => s.id === currentStep) > index;

                    let statusStyles = 'border-gray-200 text-gray-300';
                    if (isCompleted) {
                        statusStyles = 'border-blue-500 bg-blue-50 text-blue-500';
                    } else if (isActive) {
                        statusStyles = 'border-blue-500 bg-white text-blue-500 ring-4 ring-blue-100';
                    }

                    return (
                        <div key={step.id} className="flex flex-row sm:flex-col items-center gap-4 sm:gap-2 bg-white px-2 z-10">
                            <div className={`
                w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 shrink-0
                ${statusStyles}
              `}>
                                {isCompleted ? (
                                    <CheckCircle2 size={20} />
                                ) : isActive ? (
                                    <Loader2 size={20} className="animate-spin" />
                                ) : (
                                    <Circle size={20} />
                                )}
                            </div>
                            <span className={`text-sm sm:text-xs font-medium ${isActive || isCompleted ? 'text-blue-600' : 'text-gray-400'}`}>
                                {step.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default StatusDisplay;
