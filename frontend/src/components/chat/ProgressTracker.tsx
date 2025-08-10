import React from 'react';
import { 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Search, 
  FileText, 
  Code, 
  Database,
  Zap,
  Loader2
} from 'lucide-react';

interface ProgressStep {
  step: number;
  status: 'pending' | 'executing' | 'completed' | 'failed';
  message: string;
  progress: number;
  action?: string;
  plan?: {
    plan: Array<{ description: string }>;
  };
}

interface ProgressTrackerProps {
  progress: ProgressStep;
}

export function ProgressTracker({ progress }: ProgressTrackerProps) {
  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'executing':
        return <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />;
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getActionIcon = (action?: string) => {
    switch (action) {
      case 'search':
      case 'research':
        return <Search className="w-4 h-4" />;
      case 'analyze':
      case 'analysis':
        return <Database className="w-4 h-4" />;
      case 'generate':
      case 'create':
        return <FileText className="w-4 h-4" />;
      case 'execute':
      case 'process':
        return <Code className="w-4 h-4" />;
      default:
        return <Zap className="w-4 h-4" />;
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'executing':
        return 'bg-blue-500';
      case 'failed':
        return 'bg-red-500';
      default:
        return 'bg-gray-300';
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          {getStepIcon(progress.status)}
          <span className="font-medium text-gray-900">
            AI Agent Working
          </span>
        </div>
        <div className="flex-1 text-right">
          <span className="text-sm text-gray-500">
            Step {progress.step}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Overall Progress</span>
          <span className="font-medium">{progress.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(progress.status)}`}
            style={{ width: `${progress.progress}%` }}
          />
        </div>
      </div>

      {/* Current Task */}
      <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
        <div className="flex-shrink-0 mt-0.5">
          {getActionIcon(progress.action)}
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-900">
            {progress.message}
          </p>
          {progress.status === 'executing' && (
            <div className="mt-2 flex items-center space-x-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
              <span className="text-xs text-gray-500">Processing...</span>
            </div>
          )}
        </div>
      </div>

      {/* Execution Plan Preview */}
      {progress.plan && progress.plan.plan && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-900">Execution Plan</h4>
          <div className="space-y-1">
            {progress.plan.plan.slice(0, 3).map((step: { description: string }, index: number) => (
              <div key={index} className="flex items-center space-x-2 text-xs text-gray-600">
                <div className={`w-1.5 h-1.5 rounded-full ${
                  index < progress.step - 1 ? 'bg-green-500' :
                  index === progress.step - 1 ? 'bg-blue-500' : 'bg-gray-300'
                }`} />
                <span>{step.description}</span>
              </div>
            ))}
            {progress.plan.plan.length > 3 && (
              <div className="text-xs text-gray-500 ml-3.5">
                +{progress.plan.plan.length - 3} more steps...
              </div>
            )}
          </div>
        </div>
      )}

      {/* Status Message */}
      {progress.status === 'failed' && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span className="text-sm text-red-700 font-medium">
              Task failed
            </span>
          </div>
          <p className="text-sm text-red-600 mt-1">
            {progress.message}
          </p>
        </div>
      )}

      {progress.status === 'completed' && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span className="text-sm text-green-700 font-medium">
              Task completed successfully
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
