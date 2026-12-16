/**
 * Everything the store needs from the outside world besides its database.
 * Tests replace these; nothing else in the store is replaced.
 */

export interface Clock {
  now(): Date;
}

export interface Email {
  to: string;
  subject: string;
  html: string;
}

export interface EmailSender {
  send(email: Email): Promise<void>;
}

export interface ImageUpload {
  name: string;
  contentType: string;
  data: Uint8Array;
}

export interface StoredImage {
  id: string;
  url: string;
}

export interface ImageStorage {
  upload(image: ImageUpload): Promise<StoredImage>;
  remove(id: string): Promise<void>;
}
