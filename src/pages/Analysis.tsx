import { useState, useEffect } from 'react';
import { Search, Sparkles, AlertCircle, Download, Copy, History, Star, Clock, X, Wand2 } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Badge, { CategoryBadge, SeverityBadge } from '../components/common/Badge';
import ArticleCard from '../components/articles/ArticleCard';
import ArticlePreview from '../components/articles/ArticlePreview';
import CaseBuilder from '../components/analysis/CaseBuilder';
import { analyzeCaseSummary, findMatchingArticles } from '../data/analysisEngine';
import { mockCases } from '../data/mockCases';
import { useSearchHistory } from '../hooks/useSearchHistory';
import { useFavorites } from '../hooks/useFavorites';
import type { AnalysisResult, ArticleRecommendation, KCSArticle } from '../types';

export default function Analysis() {
  const [caseSummary, setCaseSummary] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [recommendations, setRecommendations] = useState<ArticleRecommendation[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<KCSArticle | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showCaseBuilder, setShowCaseBuilder] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const { history, addToHistory, removeFromHistory } = useSearchHistory();
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        handleAnalyze();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('textarea')?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [caseSummary]);

  const handleAnalyze = () => {
    if (!caseSummary.trim()) return;

    setIsAnalyzing(true);
    setShowHistory(false);

    // Simulate analysis delay
    setTimeout(() => {
      const result = analyzeCaseSummary(caseSummary);
      const matches = findMatchingArticles(result, caseSummary);

      setAnalysis(result);
      setRecommendations(matches);
      addToHistory(caseSummary, result, matches.length);
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleExportJSON = () => {
    const exportData = {
      timestamp: new Date().toISOString(),
      caseSummary,
      analysis,
      recommendations: recommendations.map(r => ({
        article: r.article,
        confidence: r.confidence,
        matchReason: r.matchReason,
        matchedKeywords: r.matchedKeywords
      }))
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kcs-analysis-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyResults = async () => {
    const text = `
KCS Navigator Analysis Results
Generated: ${new Date().toLocaleString()}

ANALYSIS:
Category: ${analysis?.category}
Severity: ${analysis?.severity}
Intent: ${analysis?.intent}
${analysis?.detectedVersion ? `OCP Version: ${analysis.detectedVersion}` : ''}

RECOMMENDATIONS (${recommendations.length}):
${recommendations.map((r, idx) => `
${idx + 1}. ${r.article.title}
   Confidence: ${(r.confidence * 100).toFixed(0)}%
   Article ID: ${r.article.id}
   Match Reason: ${r.matchReason}
   Keywords: ${r.matchedKeywords.join(', ')}
`).join('\n')}
    `.trim();

    await navigator.clipboard.writeText(text);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Analyze Case
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Paste your case summary below to receive AI-powered KCS article recommendations
          </p>
        </div>
        <div className="flex gap-2">
          {analysis && recommendations.length > 0 && (
            <>
              <Button variant="outline" size="sm" onClick={handleCopyResults} className="gap-2">
                {copySuccess ? '✓ Copied!' : <><Copy className="h-4 w-4" /> Copy</>}
              </Button>
              <Button variant="outline" size="sm" onClick={handleExportJSON} className="gap-2">
                <Download className="h-4 w-4" /> Export
              </Button>
            </>
          )}
          {history.length > 0 && (
            <Button variant="outline" size="sm" onClick={() => setShowHistory(!showHistory)} className="gap-2">
              <History className="h-4 w-4" /> History ({history.length})
            </Button>
          )}
        </div>
      </div>

      {showHistory && history.length > 0 && (
        <Card className="animate-slide-down">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Recent Searches
              </h3>
              <button onClick={() => setShowHistory(false)} className="text-gray-400 hover:text-gray-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {history.slice(0, 5).map(item => (
                <div
                  key={item.id}
                  onClick={() => {
                    setCaseSummary(item.caseSummary);
                    setShowHistory(false);
                  }}
                  className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 dark:text-gray-100 line-clamp-2 mb-1">
                        {item.caseSummary}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <span>{new Date(item.timestamp).toLocaleString()}</span>
                        <span>•</span>
                        <CategoryBadge category={item.analysis.category} />
                        <span>•</span>
                        <span>{item.recommendationCount} matches</span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromHistory(item.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 dark:hover:bg-red-900 rounded transition-opacity"
                    >
                      <X className="h-4 w-4 text-red-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      <Card className="glass-card">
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
            <Button onClick={handleAnalyze} disabled={!caseSummary.trim() || isAnalyzing} className="gap-2 glow-effect">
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

            <Button variant="outline" onClick={() => setShowCaseBuilder(true)} className="gap-2">
              <Wand2 className="h-4 w-4" />
              AI Case Builder
            </Button>

            <div className="text-sm text-gray-500 dark:text-gray-400">or try:</div>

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
                    <div key={rec.article.id} className="relative animate-slide-up hover-lift" style={{ animationDelay: `${idx * 0.05}s` }}>
                      <div className="absolute -left-3 top-4 h-8 w-8 bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg glow-effect">
                        {idx + 1}
                      </div>
                      <button
                        onClick={() => toggleFavorite(rec.article.id)}
                        className="absolute -right-2 top-2 p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:scale-110 transition-transform z-10"
                        title={isFavorite(rec.article.id) ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        <Star className={`h-5 w-5 ${isFavorite(rec.article.id) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} />
                      </button>
                      <div className="ml-6">
                        <ArticleCard
                          article={rec.article}
                          confidence={rec.confidence}
                          showConfidence
                          onClick={() => handleArticleClick(rec.article)}
                        />
                        <div className="mt-2 px-3 py-2 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/30 rounded text-xs text-gray-600 dark:text-gray-400">
                          <span className="font-medium">Match reason:</span> {rec.matchReason}
                        </div>
                        {rec.matchedKeywords.length > 0 && (
                          <div className="mt-2 px-3 flex flex-wrap gap-1">
                            {rec.matchedKeywords.map(kw => (
                              <span
                                key={kw}
                                className="px-2 py-0.5 text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded border border-green-200 dark:border-green-800"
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

      <CaseBuilder
        isOpen={showCaseBuilder}
        onClose={() => setShowCaseBuilder(false)}
        onBuildCase={(caseText) => {
          setCaseSummary(caseText);
          setShowCaseBuilder(false);
        }}
      />
    </div>
  );
}
