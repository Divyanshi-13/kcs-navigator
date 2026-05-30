import type { KCSArticle } from '../../types';
import Card from '../common/Card';
import { CategoryBadge, SeverityBadge } from '../common/Badge';
import { Eye, TrendingUp } from 'lucide-react';

interface ArticleCardProps {
  article: KCSArticle;
  onClick?: () => void;
  showConfidence?: boolean;
  confidence?: number;
}

export default function ArticleCard({ article, onClick, showConfidence, confidence }: ArticleCardProps) {
  return (
    <Card hover={!!onClick} className="cursor-pointer h-full" onClick={onClick}>
      <div className="flex flex-col h-full">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 line-clamp-2 flex-1">
            {article.title}
          </h3>
          {showConfidence && confidence !== undefined && (
            <div className="flex-shrink-0">
              <div className="flex items-center gap-1 text-primary-600 dark:text-primary-400 font-semibold">
                <TrendingUp className="h-4 w-4" />
                <span>{confidence}%</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <CategoryBadge category={article.category} />
          <SeverityBadge severity={article.severity} />
          <span className="text-xs text-gray-500 dark:text-gray-400">{article.id}</span>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 flex-1">
          {article.problem}
        </p>

        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 pt-3 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" />
            <span>{article.metadata.views.toLocaleString()} views</span>
          </div>
          <div className="flex items-center gap-1">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>{article.metadata.successRate}% success</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mt-3">
          {article.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded"
            >
              {tag}
            </span>
          ))}
          {article.tags.length > 3 && (
            <span className="px-2 py-0.5 text-xs text-gray-500">+{article.tags.length - 3}</span>
          )}
        </div>
      </div>
    </Card>
  );
}
