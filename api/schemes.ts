import schemesData from '../src/data/schemes.json';
import type { SchemeEntry } from '../src/engine/schemeMatcher';

export const schemes: SchemeEntry[] = schemesData as SchemeEntry[];

export interface SchemesApiPayload {
  updatedAt: string;
  count: number;
  schemes: SchemeEntry[];
}

export function getSchemesPayload(): SchemesApiPayload {
  return {
    updatedAt: '2026-12-22',
    count: schemes.length,
    schemes,
  };
}

interface ApiRequestLike {
  method?: string;
}

interface ApiResponseLike {
  setHeader?: (name: string, value: string) => void;
  status: (code: number) => ApiResponseLike;
  json: (body: unknown) => unknown;
}

/**
 * Serverless / Express-compatible endpoint handler for GET /api/schemes.
 * Serves the exact same bundled src/data/schemes.json used offline by the client.
 */
export default function handler(req: ApiRequestLike, res: ApiResponseLike) {
  if (req.method && req.method !== 'GET') {
    res.setHeader?.('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  res.setHeader?.('Content-Type', 'application/json; charset=utf-8');
  res.setHeader?.('Cache-Control', 'public, max-age=3600');
  return res.status(200).json(getSchemesPayload());
}
