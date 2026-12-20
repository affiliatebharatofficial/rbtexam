import { MetadataRoute } from 'next';
import { SAMPLE_BACB_QUESTIONS } from '@/lib/sample-questions';
import { ABA_GLOSSARY_TERMS } from '@/lib/seo-engine';
import { getPublishedArticles } from '@/lib/article-cms-engine';

// Real, fixed content dates — never the current date/time, so lastmod only
// changes when the content actually changes. Update a constant when you
// genuinely revise that content set.
// - Static/core pages: last site-wide content update (2026-10-30).
// - Question pages: question bank last revised 2026-09-25.
// - Glossary pages: glossary content last revised 2026-09-23.
// Articles carry their own stored updatedAt/lastReviewed dates.
const STATIC_CONTENT_DATE = '2026-10-30';
const QUESTION_CONTENT_DATE = '2026-09-25';
const GLOSSARY_CONTENT_DATE = '2026-09-23';
// - BCaBA hub/questions/mock exam: launched 2026-12-20 with the 300-question bank.
const BCABA_CONTENT_DATE = '2026-12-20';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.rbtpracticeai.com';

  // Articles come from the same source that powers /articles and
  // /api/articles, so a newly published article appears here automatically.
  const articles = getPublishedArticles();
  const articleDate = (a: (typeof articles)[number]) =>
    (a.updatedAt || a.lastReviewed || a.publishedAt || a.createdAt || STATIC_CONTENT_DATE).split('T')[0];
  const articlesIndexDate = articles.length
    ? articles.map(articleDate).sort().at(-1)!
    : STATIC_CONTENT_DATE;

  // Core Static & Pillar Routes (public, indexable, 200 only — no login,
  // dashboard, admin, profile, or other private routes)
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/rbt`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/task-list`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/rbt/mock-exam`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/rbt/questions`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/flashcards`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/rbt/flashcards`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/rbt/glossary`, lastModified: GLOSSARY_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/rbt/study-guide`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/bcaba`, lastModified: BCABA_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/bcaba/mock-exam`, lastModified: BCABA_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/bcaba/questions`, lastModified: BCABA_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/tutor`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/articles`, lastModified: articlesIndexDate, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/pricing`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/rbt/about`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/editorial-team`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/question-methodology`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/content-review`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/updates`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/privacy`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/terms`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/refund-policy`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/disclaimer`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/guarantee-terms`, lastModified: STATIC_CONTENT_DATE, changeFrequency: 'monthly', priority: 0.6 },
  ];

  // Article Pages (/articles/[slug]) — each with its real stored update date
  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${baseUrl}/articles/${a.slug}`,
    lastModified: articleDate(a),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Programmatic Question Pages (/rbt/question/[slug])
  const questionRoutes: MetadataRoute.Sitemap = SAMPLE_BACB_QUESTIONS.map((q) => ({
    url: `${baseUrl}/rbt/question/${q.id}`,
    lastModified: QUESTION_CONTENT_DATE,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  // Programmatic Glossary Term Pages (/rbt/glossary/[slug])
  const glossaryRoutes: MetadataRoute.Sitemap = ABA_GLOSSARY_TERMS.map((g) => ({
    url: `${baseUrl}/rbt/glossary/${g.slug}`,
    lastModified: GLOSSARY_CONTENT_DATE,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  // One entry per URL, first occurrence wins
  const seen = new Set<string>();
  return [...staticRoutes, ...articleRoutes, ...questionRoutes, ...glossaryRoutes].filter(
    (route) => {
      if (seen.has(route.url)) return false;
      seen.add(route.url);
      return true;
    }
  );
}
