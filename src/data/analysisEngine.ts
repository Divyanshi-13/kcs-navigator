import type { AnalysisResult, ArticleRecommendation, Category, Intent, Keyword, Severity } from '../types';
import { mockArticles } from './mockArticles';

// Technical term dictionary with categories
const technicalTerms: Record<string, { category: string; weight: number }> = {
  // Networking terms
  'ovn-kubernetes': { category: 'Networking', weight: 3 },
  'cni': { category: 'Networking', weight: 2 },
  'dns': { category: 'Networking', weight: 2 },
  'route': { category: 'Networking', weight: 2 },
  'ingress': { category: 'Networking', weight: 2 },
  'egress': { category: 'Networking', weight: 2 },
  'networkpolicy': { category: 'Networking', weight: 3 },
  'service mesh': { category: 'Networking', weight: 3 },
  'istio': { category: 'Networking', weight: 2 },
  'haproxy': { category: 'Networking', weight: 2 },
  'connectivity': { category: 'Networking', weight: 2 },

  // Authentication terms
  'certificate': { category: 'Authentication', weight: 3 },
  'x509': { category: 'Authentication', weight: 3 },
  'oauth': { category: 'Authentication', weight: 2 },
  'ldap': { category: 'Authentication', weight: 2 },
  'rbac': { category: 'Authentication', weight: 2 },
  'authentication': { category: 'Authentication', weight: 3 },
  'authorization': { category: 'Authentication', weight: 2 },
  'serviceaccount': { category: 'Authentication', weight: 2 },
  'token': { category: 'Authentication', weight: 2 },
  'tls': { category: 'Authentication', weight: 2 },

  // Storage terms
  'pvc': { category: 'Storage', weight: 3 },
  'persistentvolume': { category: 'Storage', weight: 3 },
  'storage': { category: 'Storage', weight: 2 },
  'csi': { category: 'Storage', weight: 3 },
  'volume': { category: 'Storage', weight: 2 },
  'ebs': { category: 'Storage', weight: 2 },
  'provisioning': { category: 'Storage', weight: 2 },

  // Performance terms
  'etcd': { category: 'Performance', weight: 3 },
  'latency': { category: 'Performance', weight: 2 },
  'performance': { category: 'Performance', weight: 2 },
  'memory': { category: 'Performance', weight: 2 },
  'cpu': { category: 'Performance', weight: 2 },
  'throttling': { category: 'Performance', weight: 2 },
  'oom': { category: 'Performance', weight: 3 },
  'disk': { category: 'Performance', weight: 2 },

  // Provisioning terms
  'node': { category: 'Provisioning', weight: 2 },
  'machine': { category: 'Provisioning', weight: 2 },
  'machineconfig': { category: 'Provisioning', weight: 3 },
  'kubelet': { category: 'Provisioning', weight: 2 },
  'operator': { category: 'Provisioning', weight: 2 },
  'autoscaler': { category: 'Provisioning', weight: 2 },
  'machineset': { category: 'Provisioning', weight: 2 },
};

// Semantic groupings for better matching
const semanticGroups: Record<string, string[]> = {
  'pod-failures': ['crashloopbackoff', 'imagepullbackoff', 'error', 'failed', 'crash', 'restart'],
  'networking': ['connectivity', 'timeout', 'unreachable', 'connection', 'network'],
  'certificates': ['x509', 'tls', 'certificate', 'cert', 'ssl', 'ca'],
  'storage-issues': ['pending', 'bound', 'volume', 'pvc', 'storage', 'disk'],
  'performance': ['slow', 'latency', 'degradation', 'high', 'timeout', 'pressure'],
  'authentication': ['login', 'auth', 'forbidden', 'unauthorized', 'denied', 'rbac'],
};

// Severity indicators
const severityIndicators = {
  critical: ['production', 'critical', 'outage', 'down', 'unavailable', 'oomkilled', 'degraded'],
  high: ['failing', 'error', 'unable', 'stuck', 'timeout', 'notready', 'crashloop'],
  medium: ['slow', 'intermittent', 'warning', 'pending', 'delayed'],
  low: ['minor', 'cosmetic', 'enhancement', 'question'],
};

// Intent patterns
const intentPatterns = {
  troubleshooting: ['error', 'failing', 'stuck', 'issue', 'problem', 'unable', 'cannot'],
  'error-resolution': ['crashloopbackoff', 'imagepullbackoff', 'error code', 'exception'],
  'how-to': ['how to', 'configure', 'setup', 'enable', 'create'],
  configuration: ['configure', 'config', 'settings', 'parameter'],
  'best-practices': ['best practice', 'recommendation', 'optimize', 'improve'],
};

export function analyzeCaseSummary(summary: string): AnalysisResult {
  const lowerSummary = summary.toLowerCase();

  // Extract keywords
  const keywords = extractKeywords(lowerSummary);

  // Determine category
  const category = determineCategory(keywords, lowerSummary);

  // Detect severity
  const severity = detectSeverity(lowerSummary);

  // Classify intent
  const intent = classifyIntent(lowerSummary);

  // Extract affected components
  const affectedComponents = extractComponents(lowerSummary);

  // Detect OCP version
  const detectedVersion = detectVersion(lowerSummary);

  return {
    keywords,
    category,
    severity,
    intent,
    affectedComponents,
    detectedVersion,
  };
}

function extractKeywords(text: string): Keyword[] {
  const keywords: Keyword[] = [];
  const words = text.toLowerCase().split(/\s+/);

  // Extract technical terms
  Object.entries(technicalTerms).forEach(([term, data]) => {
    if (text.includes(term)) {
      keywords.push({
        text: term,
        weight: data.weight,
        category: data.category,
      });
    }
  });

  // Extract error codes and specific patterns
  const errorPattern = /error[:\s]+[a-z0-9\s]+/gi;
  const errors = text.match(errorPattern);
  if (errors) {
    errors.forEach(err => {
      keywords.push({
        text: err.trim(),
        weight: 3,
        category: 'Error',
      });
    });
  }

  // Extract OCP component names
  const components = ['etcd', 'kube-apiserver', 'kubelet', 'coredns', 'prometheus', 'oauth', 'registry'];
  components.forEach(comp => {
    if (text.includes(comp)) {
      keywords.push({
        text: comp,
        weight: 2,
        category: 'Component',
      });
    }
  });

  // Sort by weight and deduplicate
  return keywords
    .sort((a, b) => b.weight - a.weight)
    .filter((kw, idx, arr) => arr.findIndex(k => k.text === kw.text) === idx)
    .slice(0, 15);
}

function determineCategory(keywords: Keyword[], text: string): Category {
  const categoryScores: Record<Category, number> = {
    Networking: 0,
    Authentication: 0,
    Provisioning: 0,
    Storage: 0,
    Performance: 0,
    General: 0,
  };

  // Score based on keywords
  keywords.forEach(kw => {
    if (kw.category && kw.category in categoryScores) {
      categoryScores[kw.category as Category] += kw.weight;
    }
  });

  // Additional scoring from semantic groups
  if (text.includes('pod') && (text.includes('network') || text.includes('connectivity'))) {
    categoryScores.Networking += 2;
  }
  if (text.includes('certificate') || text.includes('auth')) {
    categoryScores.Authentication += 2;
  }
  if (text.includes('node') || text.includes('machine')) {
    categoryScores.Provisioning += 2;
  }
  if (text.includes('volume') || text.includes('storage') || text.includes('pvc')) {
    categoryScores.Storage += 2;
  }
  if (text.includes('slow') || text.includes('latency') || text.includes('performance')) {
    categoryScores.Performance += 2;
  }

  // Find highest scoring category
  const entries = Object.entries(categoryScores) as [Category, number][];
  const maxScore = Math.max(...entries.map(([, score]) => score));

  if (maxScore === 0) return 'General';

  const topCategory = entries.find(([, score]) => score === maxScore);
  return topCategory ? topCategory[0] : 'General';
}

function detectSeverity(text: string): Severity {
  const scores = { critical: 0, high: 0, medium: 0, low: 0 };

  Object.entries(severityIndicators).forEach(([severity, indicators]) => {
    indicators.forEach(indicator => {
      if (text.includes(indicator)) {
        scores[severity as Severity] += 1;
      }
    });
  });

  if (scores.critical > 0) return 'critical';
  if (scores.high >= 2) return 'high';
  if (scores.high === 1 || scores.medium >= 2) return 'high';
  if (scores.medium > 0) return 'medium';
  return 'low';
}

function classifyIntent(text: string): Intent {
  const scores: Record<Intent, number> = {
    troubleshooting: 0,
    'error-resolution': 0,
    'how-to': 0,
    configuration: 0,
    'best-practices': 0,
  };

  Object.entries(intentPatterns).forEach(([intent, patterns]) => {
    patterns.forEach(pattern => {
      if (text.includes(pattern)) {
        scores[intent as Intent] += 1;
      }
    });
  });

  const entries = Object.entries(scores) as [Intent, number][];
  const maxScore = Math.max(...entries.map(([, score]) => score));

  if (maxScore === 0) return 'troubleshooting';

  const topIntent = entries.find(([, score]) => score === maxScore);
  return topIntent ? topIntent[0] : 'troubleshooting';
}

function extractComponents(text: string): string[] {
  const components: string[] = [];

  const componentPatterns = [
    'openshift-monitoring',
    'openshift-dns',
    'openshift-ingress',
    'openshift-etcd',
    'openshift-authentication',
    'openshift-image-registry',
    'openshift-machine-api',
    'kube-apiserver',
    'kubelet',
    'coredns',
    'prometheus',
    'etcd',
    'oauth',
    'registry',
  ];

  componentPatterns.forEach(comp => {
    if (text.includes(comp)) {
      components.push(comp);
    }
  });

  return [...new Set(components)];
}

function detectVersion(text: string): string | undefined {
  const versionPattern = /\b4\.\d{1,2}\b/g;
  const matches = text.match(versionPattern);
  return matches ? matches[0] : undefined;
}

export function findMatchingArticles(
  analysis: AnalysisResult,
  caseSummary: string
): ArticleRecommendation[] {
  const recommendations: ArticleRecommendation[] = [];
  const lowerSummary = caseSummary.toLowerCase();

  mockArticles.forEach(article => {
    let score = 0;
    const matchedKeywords: string[] = [];
    const matchReasons: string[] = [];

    // Category match (high weight)
    if (article.category === analysis.category) {
      score += 30;
      matchReasons.push(`Category match: ${analysis.category}`);
    }

    // Severity match
    if (article.severity === analysis.severity) {
      score += 10;
    }

    // Keyword matching
    analysis.keywords.forEach(kw => {
      // Check in tags
      if (article.tags.some(tag => tag.toLowerCase().includes(kw.text) || kw.text.includes(tag.toLowerCase()))) {
        score += kw.weight * 5;
        matchedKeywords.push(kw.text);
      }

      // Check in title
      if (article.title.toLowerCase().includes(kw.text)) {
        score += kw.weight * 8;
        matchedKeywords.push(kw.text);
      }

      // Check in problem description
      if (article.problem.toLowerCase().includes(kw.text)) {
        score += kw.weight * 3;
        matchedKeywords.push(kw.text);
      }

      // Check in symptoms
      article.symptoms.forEach(symptom => {
        if (symptom.toLowerCase().includes(kw.text)) {
          score += kw.weight * 4;
          matchedKeywords.push(kw.text);
        }
      });
    });

    // Semantic group matching
    Object.entries(semanticGroups).forEach(([groupName, terms]) => {
      const summaryMatches = terms.filter(term => lowerSummary.includes(term)).length;
      const articleMatches = terms.filter(term =>
        article.tags.some(tag => tag.toLowerCase().includes(term)) ||
        article.title.toLowerCase().includes(term) ||
        article.problem.toLowerCase().includes(term)
      ).length;

      if (summaryMatches > 0 && articleMatches > 0) {
        score += summaryMatches * articleMatches * 3;
        matchReasons.push(`Semantic match: ${groupName}`);
      }
    });

    // Version matching
    if (analysis.detectedVersion && article.metadata.ocpVersions.includes(analysis.detectedVersion)) {
      score += 5;
      matchReasons.push(`OCP version ${analysis.detectedVersion} supported`);
    }

    // Component matching
    analysis.affectedComponents.forEach(comp => {
      if (article.tags.some(tag => tag.toLowerCase().includes(comp)) ||
          article.title.toLowerCase().includes(comp)) {
        score += 8;
        matchReasons.push(`Component match: ${comp}`);
      }
    });

    // Success rate bonus
    score += article.metadata.successRate * 0.1;

    if (score > 20) {
      const confidence = Math.min(98, Math.round(score));
      recommendations.push({
        article,
        confidence,
        matchReason: matchReasons.slice(0, 3).join('; ') || 'General relevance',
        matchedKeywords: [...new Set(matchedKeywords)].slice(0, 5),
      });
    }
  });

  // Sort by confidence and return top 5
  return recommendations
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 5);
}
