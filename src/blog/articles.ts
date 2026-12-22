import cloudWatchOtlp from './articles/cloudwatch-logs-otlp-opentelemetry-transform-processor-v1.md?raw';
import parseServerLogs from './articles/how-to-parse-server-log-files-locally.md?raw';

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  imageUrl: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  keywords: string[];
  author: string;
}

export const blogArticles: BlogArticle[] = [
  {
    id: "8",
    slug: "cloudwatch-logs-otlp-opentelemetry-transform-processor-v1",
    title: "CloudWatch Logs adds OTLP delivery as OpenTelemetry Transform Processor reaches v1",
    description: "When can CloudWatch send logs straight to an OTLP endpoint? Check what your Collector changes and how Transform Processor v1 handles errors.",
    content: cloudWatchOtlp,
    imageUrl: "https://www.logvoyager.cc/og_image.png",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    readingTime: "2 min",
    keywords: ["CloudWatch Logs","OTLP delivery","OpenTelemetry Transform Processor","log processing"],
    author: "Log Voyager Team"
  },
  {
    id: "9",
    slug: "how-to-parse-server-log-files-locally",
    title: "How to parse server log files locally",
    description: "Parse a server access log locally with a short Python script. Count HTTP errors by path, spot skipped lines and verify the result without uploading your file.",
    content: parseServerLogs,
    imageUrl: "https://www.logvoyager.cc/og_image.png",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    readingTime: "3 min",
    keywords: ["server log analyzer","log file parser","access log","Python log parsing"],
    author: "Log Voyager Team"
  },
  { id: "5", slug: "log-file-viewer-vs-log-analyzer", title: "Log file viewer vs log analyzer: which one do you actually need?",
    description: "Follow one failed checkout with a log file reader, then see when repeat errors and questions about failure rates call for a log analyzer.", content: newGuide0,
    publishedAt: "2026-10-12", updatedAt: "2026-10-12", readingTime: "2 min",
    imageUrl: "https://www.logvoyager.cc/og_image.png", keywords: ["log file viewer","log file reader","log analyzer"], author: "Log Voyager Team" },
  { id: "6", slug: "analyze-nginx-access-logs-without-uploading", title: "How to analyze Nginx access logs without uploading them",
    description: "Find 502 responses in a local Nginx access log, compare them with successful requests and check what the file can tell you about timing.", content: newGuide1,
    publishedAt: "2026-11-03", updatedAt: "2026-11-03", readingTime: "2 min",
    imageUrl: "https://www.logvoyager.cc/og_image.png", keywords: ["nginx access log","nginx log analyzer","502 errors"], author: "Log Voyager Team" },
  { id: "7", slug: "how-to-read-an-apache-access-log", title: "How to read an Apache access log",
    description: "Decode a combined Apache access log line field by field, distinguish a missing asset from a broken page and know when to check the error log.", content: newGuide2,
    publishedAt: "2026-11-26", updatedAt: "2026-11-26", readingTime: "2 min",
    imageUrl: "https://www.logvoyager.cc/og_image.png", keywords: ["apache access log","apache log viewer","combined log format"], author: "Log Voyager Team" },
  {
    id: "1",
    slug: "how-to-analyze-log-files-online",
    title: "How to Analyze Log Files Online: Complete Guide for Developers",
    description: "Learn how to inspect log files locally in your browser with search, filters, bookmarks and JSON formatting - without uploading production data.",
    content: howToAnalyze,
    imageUrl: "https://images.unsplash.com/photo-1588713444222-408f6d537ca3?q=80&w=2064&auto=format&fit=crop",
    publishedAt: "2026-01-15",
    updatedAt: "2026-03-28",
    readingTime: "12 min",
    keywords: ["online log file analyzer", "log file analyzer online", "analyze log files", "log analysis guide", "devops tools"],
    author: "Log Voyager Team"
  },
  {
    id: "2",
    slug: "best-free-log-file-analyzers",
    title: "Best Free Log File Analyzers & Viewers (2026 Edition)",
    description: "Comprehensive comparison of log file analyzer online free tools. Find the best free online log file analyzer for large files, privacy, and features.",
    content: bestAnalyzers,
    imageUrl: "https://images.unsplash.com/photo-1627399270231-7d36245355a9?q=80&w=1548&auto=format&fit=crop",
    publishedAt: "2026-02-08",
    updatedAt: "2026-03-25",
    readingTime: "15 min",
    keywords: ["log file analyzer online free", "free log analyzer", "best log viewer", "log analysis tools comparison"],
    author: "Log Voyager Team"
  },
  {
    id: "3",
    slug: "online-log-reader-guide",
    title: "Online Log Reader & Viewer: Complete Guide (2026)",
    description: "Everything about online log readers and viewers. Compare client-side vs cloud-based tools, and discover the best online log file analyzer to analyze log files online free.",
    content: onlineReader,
    imageUrl: "https://images.unsplash.com/photo-1688582139492-734f3d3746d9?q=80&w=1734&auto=format&fit=crop",
    publishedAt: "2026-01-28",
    updatedAt: "2026-03-20",
    readingTime: "11 min",
    keywords: ["log reader online", "log viewer online", "online log viewer", "web-based log analyzer", "browser log viewer"],
    author: "Log Voyager Team"
  },
  {
    id: "4",
    slug: "json-log-viewer-guide",
    title: "JSON Log Viewer: Complete Guide to Structured Log Analysis",
    description: "Master JSON log analysis with the best free log file analyzer online. Learn structured logging patterns and analyze modern application logs with this online log file analyzer.",
    content: jsonViewer,
    imageUrl: "https://images.unsplash.com/photo-1656836476760-77c0d09257ce?q=80&w=1752&auto=format&fit=crop",
    publishedAt: "2026-02-20",
    updatedAt: "2026-03-30",
    readingTime: "14 min",
    keywords: ["json log viewer", "json log analyzer", "structured logging", "json log format", "ndjson viewer"],
    author: "Log Voyager Team"
  }
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find(article => article.slug === slug);
}

export function getAllArticles(): BlogArticle[] {
  return blogArticles.sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getRelatedArticles(currentSlug: string, limit: number = 3): BlogArticle[] {
  const current = getArticleBySlug(currentSlug);
  if (!current) return [];
  
  const currentTerms = new Set(current.keywords.join(' ').toLowerCase().split(/[^a-z0-9]+/).filter(term => term.length > 3));
  return blogArticles
    .filter(article => article.slug !== currentSlug)
    .map(article => ({
      article,
      score: article.keywords.join(' ').toLowerCase().split(/[^a-z0-9]+/).filter(term => currentTerms.has(term)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ article }) => article);
}
import howToAnalyze from './articles/how-to-analyze-log-files-online.md?raw';
import bestAnalyzers from './articles/best-free-log-file-analyzers.md?raw';
import onlineReader from './articles/online-log-reader-guide.md?raw';
import jsonViewer from './articles/json-log-viewer-guide.md?raw';
import newGuide0 from './articles/log-file-viewer-vs-log-analyzer.md?raw';
import newGuide1 from './articles/analyze-nginx-access-logs-without-uploading.md?raw';
import newGuide2 from './articles/how-to-read-an-apache-access-log.md?raw';
