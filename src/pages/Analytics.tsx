import Card from '../components/common/Card';
import { BarChart3, TrendingUp, FileText, Target } from 'lucide-react';
import { mockArticles } from '../data/mockArticles';

export default function Analytics() {
  const totalArticles = mockArticles.length;
  const avgSuccessRate = Math.round(
    mockArticles.reduce((sum, article) => sum + article.metadata.successRate, 0) / totalArticles
  );
  const totalViews = mockArticles.reduce((sum, article) => sum + article.metadata.views, 0);

  const categoryStats = mockArticles.reduce((acc, article) => {
    acc[article.category] = (acc[article.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topArticles = [...mockArticles]
    .sort((a, b) => b.metadata.views - a.metadata.views)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Analytics Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Performance metrics and insights for KCS Navigator
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
              <FileText className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Articles</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{totalArticles}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <Target className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Avg Success Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{avgSuccessRate}%</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Views</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {totalViews.toLocaleString()}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <BarChart3 className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Categories</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {Object.keys(categoryStats).length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Articles by Category
          </h2>
          <div className="space-y-3">
            {Object.entries(categoryStats)
              .sort(([, a], [, b]) => b - a)
              .map(([category, count]) => {
                const percentage = Math.round((count / totalArticles) * 100);
                return (
                  <div key={category}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {category}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {count} ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Top 5 Most Viewed Articles
          </h2>
          <div className="space-y-3">
            {topArticles.map((article, idx) => (
              <div
                key={article.id}
                className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg"
              >
                <div className="flex-shrink-0 h-6 w-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                    {article.title}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {article.id} • {article.metadata.views.toLocaleString()} views
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="bg-gradient-to-br from-primary-50 to-blue-50 dark:from-primary-900 dark:to-blue-900 border-primary-200 dark:border-primary-700">
        <div className="text-center py-8">
          <BarChart3 className="h-16 w-16 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Analytics Dashboard
          </h3>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            This prototype demonstrates the KCS Navigator's analytics capabilities. In a production
            environment, this would track real analysis sessions, confidence scores, user feedback,
            and article effectiveness over time.
          </p>
        </div>
      </Card>
    </div>
  );
}
