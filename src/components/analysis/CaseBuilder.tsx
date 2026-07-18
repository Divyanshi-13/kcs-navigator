import { useState } from 'react';
import { MessageSquare, Plus, X, Wand2 } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';

interface CaseBuilderProps {
  onBuildCase: (caseText: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

interface CaseBuilderField {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  required: boolean;
}

export default function CaseBuilder({ onBuildCase, isOpen, onClose }: CaseBuilderProps) {
  const [fields, setFields] = useState<CaseBuilderField[]>([
    {
      id: 'symptom',
      label: 'What is the problem or symptom?',
      value: '',
      placeholder: 'e.g., Pods are not starting, network connectivity issues, login failures...',
      required: true
    },
    {
      id: 'component',
      label: 'Which component is affected?',
      value: '',
      placeholder: 'e.g., OpenShift Router, API Server, etcd, SDN...',
      required: false
    },
    {
      id: 'error',
      label: 'Any error messages?',
      value: '',
      placeholder: 'Paste any error messages or logs you see...',
      required: false
    },
    {
      id: 'version',
      label: 'OpenShift version?',
      value: '',
      placeholder: 'e.g., 4.12, 4.13, 4.14...',
      required: false
    },
    {
      id: 'when',
      label: 'When did this start?',
      value: '',
      placeholder: 'e.g., After upgrade, suddenly, after configuration change...',
      required: false
    }
  ]);

  const updateField = (id: string, value: string) => {
    setFields(prev => prev.map(f => f.id === id ? { ...f, value } : f));
  };

  const handleGenerate = () => {
    const filledFields = fields.filter(f => f.value.trim());

    if (filledFields.length === 0) return;

    const caseText = filledFields
      .map(f => {
        if (f.id === 'symptom') return f.value;
        if (f.id === 'error') return `Error: ${f.value}`;
        if (f.id === 'component') return `Affected component: ${f.value}`;
        if (f.id === 'version') return `OpenShift version ${f.value}`;
        if (f.id === 'when') return `Started ${f.value}`;
        return f.value;
      })
      .join('. ');

    onBuildCase(caseText);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in" onClick={e => e.stopPropagation()}>
        <div className="sticky top-0 bg-white dark:bg-gray-800 pb-4 border-b border-gray-200 dark:border-gray-700 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 bg-gradient-to-br from-primary-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Wand2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  AI Case Builder
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Answer a few questions to build your case summary
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div className="flex gap-3">
              <MessageSquare className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900 dark:text-blue-100">
                <p className="font-medium mb-1">Don't have a complete case description?</p>
                <p className="text-blue-700 dark:text-blue-300">
                  Just answer the questions below. We'll build an effective case summary for you automatically.
                </p>
              </div>
            </div>
          </div>

          {fields.map(field => (
            <div key={field.id} className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              <textarea
                value={field.value}
                onChange={(e) => updateField(field.id, e.target.value)}
                placeholder={field.placeholder}
                rows={field.id === 'error' ? 4 : 2}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 resize-none transition-all"
              />
            </div>
          ))}

          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <Button
              onClick={handleGenerate}
              disabled={!fields.some(f => f.value.trim())}
              className="flex-1 gap-2"
            >
              <Wand2 className="h-4 w-4" />
              Generate Case Summary
            </Button>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
