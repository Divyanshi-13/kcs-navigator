import { useState } from 'react';
import { Search, Sparkles, AlertCircle } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Badge, { CategoryBadge, SeverityBadge } from '../components/common/Badge';
import ArticleCard from '../components/articles/ArticleCard';
import ArticlePreview from '../components/articles/ArticlePreview';
import { analyzeCaseSummary, findMatchingArticles } from '../data/analysisEngine';
import { mockCases } from '../data/mockCases';
import type { AnalysisResult, ArticleRecommendation, KCSArticle } from '../types';

export default function Analysis() {
  const [caseSummary, setCaseSummary] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [recommendations, setRecommendations] = useState<ArticleRecommendation[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<KCSArticle | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleAnalyze = () => {
    if (!caseSummary.trim()) return;

    setIsAnalyzing(true);

    // Simulate analysis delay
    setTimeout(() => {
      const result = analyzeCaseSummary(caseSummary);
      const matches = findMatchingArticles(result, caseSummary);

      setAnalysis(result);
      setRecommendations(matches);
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleSampleCase = (caseId: string) => {
    const sampleCase = mockCases.find(c => c.id === caseId);
    if (sampleCase) {
      setCaseSummary(sampleCase.summary);
    }
  };

  const handleArticleClick = (article: KCSArticle) => {
    setSelectedArticle(article);
    setIsPreviewOpen(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Analyze Case
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Paste your case summary below to receive AI-powered KCS article recommendations
        </p>
      </div>

      <Card>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Case Summary
              </label>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {caseSummary.length} / 5000 characters
              </span>
            </div>
            <textarea
              value={caseSummary}
              onChange={(e) => setCaseSummary(e.target.value)}
              placeholder="Paste the case summary here. Include error messages, symptoms, affected components, and any relevant details about the OpenShift cluster..."
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 resize-none"
              rows={8}
              maxLength={5000}
            />
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <Button onClick={handleAnalyze} disabled={!caseSummary.trim() || isAnalyzing} className="gap-2">
              {isAnalyzing ? (
                <>
                  <LoadingSpinner size="sm" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  Analyze Case
                </>
              )}
            </Button>

            <div className="text-sm text-gray-500 dark:text-gray-400">or try a sample:</div>

            {['CASE-001', 'CASE-002', 'CASE-003'].map(id => (
              <Button
                key={id}
                variant="outline"
                size="sm"
                onClick={() => handleSampleCase(id)}
              >
                {id}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {analysis && (
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  Analysis Results
                </h2>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Category
                  </p>
                  <CategoryBadge category={analysis.category} />
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Severity
                  </p>
                  <SeverityBadge severity={analysis.severity} />
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Intent
                  </p>
                  <Badge variant="info">{analysis.intent}</Badge>
                </div>

                {analysis.detectedVersion && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      OCP Version
                    </p>
                    <Badge>{analysis.detectedVersion}</Badge>
                  </div>
                )}

                {analysis.affectedComponents.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Affected Components
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {analysis.affectedComponents.map(comp => (
                        <Badge key={comp} variant="default" size="sm">
                          {comp}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Detected Keywords
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.keywords.slice(0, 10).map((kw, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 text-xs bg-primary-50 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded border border-primary-200 dark:border-primary-700"
                      >
                        {kw.text}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="lg:row-span-2">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Recommended KCS Articles
              </h2>

              {recommendations.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <AlertCircle className="h-12 w-12 text-gray-400 mb-3" />
                  <p className="text-gray-600 dark:text-gray-400">
                    No matching articles found. Try adjusting your case summary.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recommendations.map((rec, idx) => (
                    <div key={rec.article.id} className="relative">
                      <div className="absolute -left-3 top-4 h-8 w-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {idx + 1}
                      </div>
                      <div className="ml-6">
                        <ArticleCard
                          article={rec.article}
                          confidence={rec.confidence}
                          showConfidence
                          onClick={() => handleArticleClick(rec.article)}
                        />
                        <div className="mt-2 px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded text-xs text-gray-600 dark:text-gray-400">
                          <span className="font-medium">Match reason:</span> {rec.matchReason}
                        </div>
                        {rec.matchedKeywords.length > 0 && (
                          <div className="mt-2 px-3 flex flex-wrap gap-1">
                            {rec.matchedKeywords.map(kw => (
                              <span
                                key={kw}
                                className="px-2 py-0.5 text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded"
                              >
                                {kw}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      )}

      <ArticlePreview
        article={selectedArticle}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
      />
    </div>
  );
}
