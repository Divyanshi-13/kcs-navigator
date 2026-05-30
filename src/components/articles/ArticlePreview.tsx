import type { KCSArticle } from '../../types';
import Modal from '../common/Modal';
import { CategoryBadge, SeverityBadge } from '../common/Badge';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface ArticlePreviewProps {
  article: KCSArticle | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ArticlePreview({ article, isOpen, onClose }: ArticlePreviewProps) {
  const [copied, setCopied] = useState(false);

  if (!article) return null;

  const handleCopyId = () => {
    navigator.clipboard.writeText(article.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={article.title} size="xl">
      <div className="space-y-6">
        <div className="flex items-center gap-3 flex-wrap">
          <CategoryBadge category={article.category} />
          <SeverityBadge severity={article.severity} />
          <button
            onClick={handleCopyId}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            {article.id}
          </button>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Problem</h3>
          <p className="text-gray-700 dark:text-gray-300">{article.problem}</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Symptoms</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
            {article.symptoms.map((symptom, idx) => (
              <li key={idx}>{symptom}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Resolution Steps</h3>
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <pre className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300 font-mono">
              {article.resolution}
            </pre>
          </div>
        </div>

        {article.relatedArticles.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Related Articles
            </h3>
            <div className="flex gap-2 flex-wrap">
              {article.relatedArticles.map(id => (
                <span
                  key={id}
                  className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded text-sm"
                >
                  {id}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Views</p>
            <p className="font-semibold text-gray-900 dark:text-gray-100">
              {article.metadata.views.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Success Rate</p>
            <p className="font-semibold text-gray-900 dark:text-gray-100">
              {article.metadata.successRate}%
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Last Updated</p>
            <p className="font-semibold text-gray-900 dark:text-gray-100">
              {new Date(article.metadata.lastUpdated).toLocaleDateString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">OCP Versions</p>
            <p className="font-semibold text-gray-900 dark:text-gray-100">
              {article.metadata.ocpVersions.join(', ')}
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Tags</h4>
          <div className="flex flex-wrap gap-2">
            {article.tags.map(tag => (
              <span
                key={tag}
                className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
