import { z } from 'zod';
import { SeoAnalysisResult } from '../types';

export const seoAnalyzerSchema = z.object({
  url: z.string().url().describe('The absolute URL of the website to analyze, starting with http:// or https://.'),
  depth: z.enum(['shallow', 'deep']).optional().default('shallow').describe('Analysis depth. Deep performs multi-page structural analysis.')
});

export type SeoAnalyzerInput = z.infer<typeof seoAnalyzerSchema>;

// Helper to clean and format output
export async function analyzeWebsiteAction(input: SeoAnalyzerInput): Promise<SeoAnalysisResult> {
  const { url } = input;

  // Artificial delay so the user can appreciate the "Input Available" / "Waiting for server" state
  await new Promise((resolve) => setTimeout(resolve, 1800));

  // Trigger error state for testing
  if (url.includes('error') || url.includes('fail') || url.includes('invalid')) {
    throw new Error(`Failed to establish a secure connection to "${url}". SSL handshake timed out after 10000ms.`);
  }

  // Set up mock metadata based on common domains for a realistic experience
  let title = 'Default Site Title';
  let description = 'This is a description extracted from the website meta tags.';
  let keywords = ['web', 'react', 'nextjs'];
  let ogImage = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60';
  let wordCount = 1200;
  let h1Count = 1;
  let h2Count = 4;
  let h3Count = 12;

  try {
    const parsedUrl = new URL(url);
    const host = parsedUrl.hostname.toLowerCase().replace('www.', '');

    if (host.includes('github')) {
      title = 'GitHub: Let’s build from here · GitHub';
      description = 'GitHub is where over 100 million developers shape the future of software, collaborate on code, and host repositories.';
      keywords = ['git', 'github', 'code', 'software', 'collaboration'];
      ogImage = 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=800&auto=format&fit=crop&q=60';
      wordCount = 2450;
      h1Count = 2;
      h2Count = 15;
      h3Count = 30;
    } else if (host.includes('vercel')) {
      title = 'Vercel: Build and deploy the global experience · Vercel';
      description = 'Vercel’s frontend cloud gives developer teams the frameworks, workflows, and infrastructure to build a faster, more secure Web.';
      keywords = ['vercel', 'nextjs', 'cloud', 'hosting', 'frontend', 'serverless'];
      ogImage = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60';
      wordCount = 1850;
      h1Count = 1;
      h2Count = 8;
      h3Count = 24;
    } else if (host.includes('google')) {
      title = 'Google';
      description = 'Search the world\'s information, including webpages, images, videos and more. Google has many special features to help you find exactly what you\'re looking for.';
      keywords = ['search', 'google', 'engine', 'information'];
      ogImage = 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=800&auto=format&fit=crop&q=60';
      wordCount = 350;
      h1Count = 1;
      h2Count = 0;
      h3Count = 2;
    } else {
      // Dynamic fallback
      const cleanHost = host.split('.')[0];
      title = `${cleanHost.charAt(0).toUpperCase() + cleanHost.slice(1)} - Premium Web Portal`;
      description = `Welcome to the official portal of ${cleanHost}. Discover our services, documentation, and the latest developer updates.`;
      keywords = [cleanHost, 'web', 'services', 'platform'];
      wordCount = Math.floor(Math.random() * 1500) + 500;
      h1Count = Math.random() > 0.3 ? 1 : 0;
      h2Count = Math.floor(Math.random() * 6) + 1;
      h3Count = Math.floor(Math.random() * 15) + 3;
    }
  } catch {
    throw new Error('Invalid URL provided. Please enter a valid, absolute URL.');
  }

  // Calculate a dynamic score based on SEO best practices
  let score = 95;
  const issues: Array<{ type: 'error' | 'warning' | 'info'; message: string }> = [];

  if (h1Count === 0) {
    score -= 15;
    issues.push({ type: 'error', message: 'Missing H1 heading. Every page should have exactly one H1 tag.' });
  } else if (h1Count > 1) {
    score -= 5;
    issues.push({ type: 'warning', message: 'Multiple H1 headings found. Use only one H1 for optimal search relevance.' });
  }

  if (!description || description.length < 50) {
    score -= 15;
    issues.push({ type: 'error', message: 'Meta description is too short or missing. Search engines use this for snippet previews.' });
  } else if (description.length > 160) {
    score -= 5;
    issues.push({ type: 'warning', message: 'Meta description is longer than 160 characters. Content might be truncated in search results.' });
  }

  if (wordCount < 400) {
    score -= 10;
    issues.push({ type: 'warning', message: 'Low word count. Consider adding more high-quality textual content to improve ranking.' });
  }

  if (!ogImage) {
    score -= 10;
    issues.push({ type: 'info', message: 'OpenGraph preview image (og:image) not defined. Social shares will display without rich media previews.' });
  } else {
    issues.push({ type: 'info', message: 'OpenGraph preview image detected. Social card rendering is active.' });
  }

  return {
    url,
    meta: {
      title,
      description,
      ogImage,
      keywords
    },
    stats: {
      wordCount,
      headingCount: { h1: h1Count, h2: h2Count, h3: h3Count },
      loadTimeMs: Math.floor(Math.random() * 250) + 80
    },
    score: Math.max(30, score),
    issues,
    preview: {
      googleSnippet: `${title}\n${url}\n${description.slice(0, 150)}...`,
      facebookTitle: title
    }
  };
}
