export interface Input {
  designId: string;
  revision: string;
  artifactDigest: string;
  license: string;
  bomCount: number;
  verificationPlan: boolean;
  benignScope: boolean;
}
export type Preview = { ok: true; mode: 'preview'; result: Readonly<Record<string, unknown>> } | { ok: false; mode: 'preview'; reason: string };
export function preview(input: Input): Preview;
