import "server-only";

import { randomUUID } from "node:crypto";
import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

export const MAX_IMAGE_BYTES = 1024 * 1024;
export const MEDIA_NAME = /^[0-9a-f-]{36}\.(webp|jpg|png)$/;
export const MEDIA_TYPES = { webp: "image/webp", jpg: "image/jpeg", png: "image/png" } as const;

let client: S3Client | undefined;

function s3() {
  const endpoint = process.env.S3_ENDPOINT || undefined;
  client ??= new S3Client({ region: process.env.APP_AWS_REGION ?? "ap-south-1", endpoint, forcePathStyle: Boolean(endpoint) });
  return client;
}

function bucket() {
  const name = process.env.MEDIA_BUCKET;
  if (!name) throw new Error("MEDIA_BUCKET is not set");
  return name;
}

/** Decides the type from the file's own bytes, never from what the browser claims. */
export function sniffImage(bytes: Uint8Array): keyof typeof MEDIA_TYPES | undefined {
  const starts = (offset: number, ...expected: number[]) => expected.every((byte, i) => bytes[offset + i] === byte);
  if (starts(0, 0xff, 0xd8, 0xff)) return "jpg";
  if (starts(0, 0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return "png";
  if (starts(0, 0x52, 0x49, 0x46, 0x46) && starts(8, 0x57, 0x45, 0x42, 0x50)) return "webp";
}

export async function saveImage(bytes: Uint8Array, type: keyof typeof MEDIA_TYPES) {
  const name = `${randomUUID()}.${type}`;
  await s3().send(new PutObjectCommand({ Bucket: bucket(), Key: `media/${name}`, Body: bytes, ContentType: MEDIA_TYPES[type] }));
  return `/media/${name}`;
}

export async function readImage(name: string) {
  const response = await s3().send(new GetObjectCommand({ Bucket: bucket(), Key: `media/${name}` }));
  return response.Body?.transformToByteArray();
}
