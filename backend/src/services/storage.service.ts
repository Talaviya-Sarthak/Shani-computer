import fs from 'fs';
import path from 'path';
import { config } from '../config';

export interface UploadResult {
  filename: string;
  originalName: string;
  mimeType: string;
  fileSize: number;
  fileUrl: string;
  storagePath: string;
  bucketName: string;
}

export class StorageService {
  private static instance: StorageService;

  private constructor() {
    // Ensure local upload dir exists
    if (!fs.existsSync(config.storage.uploadDir)) {
      fs.mkdirSync(config.storage.uploadDir, { recursive: true });
    }
  }

  public static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService();
    }
    return StorageService.instance;
  }

  /**
   * Save uploaded file to configured storage driver
   */
  public async saveFile(
    file: Express.Multer.File,
    subfolder: string = 'general'
  ): Promise<UploadResult> {
    const timestamp = Date.now();
    const sanitizedName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    const filename = `${timestamp}_${sanitizedName}`;

    if (config.storage.driver === 'supabase' && config.storage.supabaseUrl && config.storage.supabaseKey) {
      try {
        // Direct REST upload to Supabase Storage
        const uploadPath = `${subfolder}/${filename}`;
        const uploadUrl = `${config.storage.supabaseUrl}/storage/v1/object/${config.storage.bucket}/${uploadPath}`;

        const response = await fetch(uploadUrl, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${config.storage.supabaseKey}`,
            'Content-Type': file.mimetype,
            'x-upsert': 'true',
          },
          body: new Uint8Array(file.buffer),
        });

        if (!response.ok) {
          throw new Error(`Supabase upload failed: ${response.statusText}`);
        }

        const publicUrl = `${config.storage.supabaseUrl}/storage/v1/object/public/${config.storage.bucket}/${uploadPath}`;

        return {
          filename,
          originalName: file.originalname,
          mimeType: file.mimetype,
          fileSize: file.size,
          fileUrl: publicUrl,
          storagePath: uploadPath,
          bucketName: config.storage.bucket,
        };
      } catch (err) {
        console.warn('[StorageService] Supabase upload failed, falling back to local:', err);
      }
    }

    // Local Disk Fallback
    const targetDir = path.join(config.storage.uploadDir, subfolder);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const filePath = path.join(targetDir, filename);
    await fs.promises.writeFile(filePath, file.buffer);

    const fileUrl = `/uploads/${subfolder}/${filename}`;

    return {
      filename,
      originalName: file.originalname,
      mimeType: file.mimetype,
      fileSize: file.size,
      fileUrl,
      storagePath: `${subfolder}/${filename}`,
      bucketName: 'local',
    };
  }

  /**
   * Delete file from storage
   */
  public async deleteFile(storagePath: string, bucketName: string): Promise<boolean> {
    try {
      if (bucketName === 'local' || !config.storage.supabaseKey) {
        const filePath = path.join(config.storage.uploadDir, storagePath);
        if (fs.existsSync(filePath)) {
          await fs.promises.unlink(filePath);
          return true;
        }
      } else {
        const deleteUrl = `${config.storage.supabaseUrl}/storage/v1/object/${bucketName}/${storagePath}`;
        await fetch(deleteUrl, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${config.storage.supabaseKey}`,
          },
        });
        return true;
      }
    } catch (err) {
      console.error('[StorageService] Error deleting file:', err);
    }
    return false;
  }
}

export const storageService = StorageService.getInstance();

