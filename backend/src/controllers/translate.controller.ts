import { Request, Response } from 'express';
import { TranslationService } from '../services/translation.service';

export class TranslateController {
  public static async translate(req: Request, res: Response): Promise<void> {
    try {
      const { text, from = 'gu', to = 'en' } = req.body;

      if (!text || typeof text !== 'string') {
        res.status(400).json({
          success: false,
          message: 'text string is required',
        });
        return;
      }

      const translated = await TranslationService.translate(text, String(from), String(to));

      res.status(200).json({
        success: true,
        data: {
          original: text,
          translated,
          from,
          to,
        },
      });
    } catch (error: any) {
      console.error('[TranslateController.translate] Error:', error);
      res.status(500).json({
        success: false,
        message: 'Translation error',
        error: error.message,
      });
    }
  }
}

