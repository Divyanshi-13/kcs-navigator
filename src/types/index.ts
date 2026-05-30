export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type Category = 'Networking' | 'Authentication' | 'Provisioning' | 'Storage' | 'Performance' | 'General';
export type Intent = 'troubleshooting' | 'how-to' | 'error-resolution' | 'configuration' | 'best-practices';

export interface Keyword {
  text: string;
  weight: number;
  category?: string;
}

export interface KCSArticle {
  id: string;
  title: string;
  category: Category;
  tags: string[];
  severity: Severity;
  problem: string;
  symptoms: string[];
  resolution: string;
  relatedArticles: string[];
  metadata: {
    views: number;
    successRate: number;
    lastUpdated: string;
    ocpVersions: string[];
  };
}

export interface CaseSummary {
  id: string;
  summary: string;
  createdAt: string;
}

export interface AnalysisResult {
  keywords: Keyword[];
  category: Category;
  severity: Severity;
  intent: Intent;
  affectedComponents: string[];
  detectedVersion?: string;
}

export interface ArticleRecommendation {
  article: KCSArticle;
  confidence: number;
  matchReason: string;
  matchedKeywords: string[];
}

export interface AnalyticsData {
  totalCases: number;
  averageConfidence: number;
  categoryDistribution: {
    category: Category;
    count: number;
  }[];
  topArticles: {
    articleId: string;
    title: string;
    matchCount: number;
  }[];
  trendsOverTime: {
    date: string;
    count: number;
  }[];
}

export interface FilterOptions {
  categories: Category[];
  severities: Severity[];
  tags: string[];
  searchQuery: string;
}

export type SortOption = 'relevance' | 'views' | 'successRate' | 'date';
export type ViewMode = 'grid' | 'list';
