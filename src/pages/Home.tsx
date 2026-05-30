import { Link } from 'react-router-dom';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { FileSearch, Library, BarChart3, Sparkles, Zap, Target } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
          <Sparkles className="h-4 w-4" />
          AI-Powered KCS Recommendations
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100">
          Welcome to KCS Navigator
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Intelligent case analysis and KCS article recommendations for OpenShift Container Platform.
          Reduce resolution time and accelerate support workflows with AI-powered insights.
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <Link to="/analyze">
            <Button size="lg" className="gap-2">
              <FileSearch className="h-5 w-5" />
              Analyze Case
            </Button>
          </Link>
          <Link to="/library">
            <Button size="lg" variant="outline" className="gap-2">
              <Library className="h-5 w-5" />
              Browse Articles
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 pt-8">
        <Card>
          <div className="space-y-3">
            <div className="h-12 w-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
              <Zap className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Instant Analysis
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Paste your case summary and get immediate AI-powered analysis with keyword extraction,
              severity detection, and intent classification.
            </p>
          </div>
        </Card>

        <Card>
          <div className="space-y-3">
            <div className="h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <Target className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Precise Matching
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Advanced matching algorithm surfaces the most relevant KCS articles with confidence
              scores and detailed match reasons.
            </p>
          </div>
        </Card>

        <Card>
          <div className="space-y-3">
            <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <BarChart3 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Analytics Dashboard
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Track analysis trends, most matched articles, category distribution, and confidence
              metrics over time.
            </p>
          </div>
        </Card>
      </div>

      <Card className="bg-gradient-to-br from-primary-50 to-blue-50 dark:from-primary-900 dark:to-blue-900 border-primary-200 dark:border-primary-700">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              How It Works
            </h2>
            <ol className="space-y-3 text-gray-700 dark:text-gray-300">
              <li className="flex gap-3">
                <span className="flex-shrink-0 h-6 w-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  1
                </span>
                <span>Paste or select a customer case summary</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 h-6 w-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  2
                </span>
                <span>AI analyzes keywords, severity, intent, and context</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 h-6 w-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  3
                </span>
                <span>Get ranked KCS article recommendations with confidence scores</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 h-6 w-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  4
                </span>
                <span>View full article details and resolution steps</span>
              </li>
            </ol>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Coverage Areas</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Networking</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">8 articles</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Authentication</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">5 articles</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Provisioning</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">6 articles</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Storage</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">4 articles</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Performance</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">3 articles</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
