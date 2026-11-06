import crypto from 'crypto';
import { prisma } from '../utils/prisma';

export class TranslationService {
  /**
   * Compute a deterministic hash for caching
   */
  private static computeHash(text: string, fromLang: string, toLang: string): string {
    return crypto
      .createHash('sha256')
      .update(`${fromLang}:${toLang}:${text.trim()}`)
      .digest('hex');
  }

  /**
   * Translate text/HTML from Gujarati to English (or any from->to pair)
   * Preserves HTML tags, attributes, inline styles, and links.
   */
  public static async translate(
    text: string,
    fromLang: string = 'gu',
    toLang: string = 'en'
  ): Promise<string> {
    if (!text || !text.trim()) {
      return text;
    }

    // If source and target are same, no translation needed
    if (fromLang.toLowerCase() === toLang.toLowerCase()) {
      return text;
    }

    const sourceHash = this.computeHash(text, fromLang, toLang);

    // 1. Check database cache
    try {
      const cached = await prisma.translationCache.findUnique({
        where: { sourceHash },
      });
      if (cached && cached.targetText) {
        return cached.targetText;
      }
    } catch (err) {
      console.warn('[TranslationService] Cache lookup error (continuing):', err);
    }

    // 2. Perform translation preserving HTML tags
    let translatedResult = text;
    try {
      translatedResult = await this.translateHtmlWithTags(text, fromLang, toLang);

      // 3. Save to database cache
      try {
        await prisma.translationCache.upsert({
          where: { sourceHash },
          create: {
            sourceHash,
            sourceText: text,
            targetText: translatedResult,
            fromLang,
            toLang,
          },
          update: {
            targetText: translatedResult,
            updatedAt: new Date(),
          },
        });
      } catch (cacheWriteErr) {
        console.warn('[TranslationService] Failed to cache translation:', cacheWriteErr);
      }
    } catch (translateErr) {
      console.warn('[TranslationService] Online translation failed, falling back to original:', translateErr);
      // Fallback gracefully to original text
      return text;
    }

    return translatedResult;
  }

  /**
   * Tokenize HTML tags and translate plain text segments
   */
  private static async translateHtmlWithTags(
    html: string,
    fromLang: string,
    toLang: string
  ): Promise<string> {
    // Extract HTML tags
    const tags: string[] = [];
    const tokenized = html.replace(/<[^>]+>/g, (tagMatch) => {
      const idx = tags.length;
      tags.push(tagMatch);
      return ` [[[TAG_${idx}]]] `;
    });

    // Split text into manageable chunks (< 2000 chars) to prevent query string limits
    const chunks = this.splitIntoChunks(tokenized, 1800);
    const translatedChunks: string[] = [];

    for (const chunk of chunks) {
      if (!chunk.trim()) {
        translatedChunks.push(chunk);
        continue;
      }

      const translatedChunk = await this.translateSegment(chunk, fromLang, toLang);
      translatedChunks.push(translatedChunk);
    }

    let reconstructed = translatedChunks.join('');

    // Restore HTML tags with regex tolerant to space adjustments by translator
    reconstructed = reconstructed.replace(/\[\[\[\s*TAG_(\d+)\s*\]\]\]/gi, (_match, indexStr) => {
      const idx = parseInt(indexStr, 10);
      return tags[idx] !== undefined ? tags[idx] : _match;
    });

    return reconstructed;
  }

  /**
   * Helper to query Google Translate Free Endpoint
   */
  private static async translateSegment(
    segment: string,
    fromLang: string,
    toLang: string
  ): Promise<string> {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(
      fromLang
    )}&tl=${encodeURIComponent(toLang)}&dt=t&q=${encodeURIComponent(segment)}`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        },
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Google translate returned status ${response.status}`);
      }

      const data = (await response.json()) as any;
      if (Array.isArray(data) && Array.isArray(data[0])) {
        return data[0].map((item: any) => item[0] || '').join('');
      }

      return segment;
    } finally {
      clearTimeout(timeout);
    }
  }

  private static splitIntoChunks(text: string, maxLen: number): string[] {
    const chunks: string[] = [];
    let start = 0;
    while (start < text.length) {
      let end = start + maxLen;
      if (end >= text.length) {
        chunks.push(text.slice(start));
        break;
      }
      // Try to break at a newline or space
      const lastSpace = text.lastIndexOf(' ', end);
      if (lastSpace > start + maxLen * 0.5) {
        end = lastSpace;
      }
      chunks.push(text.slice(start, end));
      start = end;
    }
    return chunks;
  }
}

