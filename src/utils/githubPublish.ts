// src/utils/githubPublish.ts
// GitHub Git Data API publisher for atomic multi-file commits (products.json + images)
// directly from the browser admin UI.

import type { RawProduct } from '../data/products';
import { decryptSecretWithPassword, encryptSecretWithPassword } from './adminAuth';
import {
  cleanProductForSave,
  validateProduct,
  type PendingImageUpload,
} from './adminProducts';

export const GITHUB_SETTINGS_KEY = 'mkfix_admin_github_settings_v1';

export interface GitHubRepoConfig {
  owner: string;
  repo: string;
  branch: string;
}

export interface StoredGitHubSettings extends GitHubRepoConfig {
  tokenPlain?: string;
  tokenEncrypted?: string;
}

export const DEFAULT_GITHUB_CONFIG: GitHubRepoConfig = {
  owner: 'mkfixYT',
  repo: 'mkfix-malmo',
  branch: 'main',
};

export function loadGitHubSettings(): StoredGitHubSettings {
  try {
    const raw = window.localStorage.getItem(GITHUB_SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_GITHUB_CONFIG };
    const parsed = JSON.parse(raw) as Partial<StoredGitHubSettings>;
    return {
      owner: parsed.owner?.trim() || DEFAULT_GITHUB_CONFIG.owner,
      repo: parsed.repo?.trim() || DEFAULT_GITHUB_CONFIG.repo,
      branch: parsed.branch?.trim() || DEFAULT_GITHUB_CONFIG.branch,
      tokenPlain: parsed.tokenPlain,
      tokenEncrypted: parsed.tokenEncrypted,
    };
  } catch {
    return { ...DEFAULT_GITHUB_CONFIG };
  }
}

export async function saveGitHubSettings(
  config: GitHubRepoConfig,
  token: string | null,
  encryptPassword?: string
): Promise<StoredGitHubSettings> {
  const next: StoredGitHubSettings = {
    owner: config.owner.trim() || DEFAULT_GITHUB_CONFIG.owner,
    repo: config.repo.trim() || DEFAULT_GITHUB_CONFIG.repo,
    branch: config.branch.trim() || DEFAULT_GITHUB_CONFIG.branch,
  };

  const cleanToken = token?.trim() ?? '';
  if (cleanToken) {
    if (encryptPassword) {
      next.tokenEncrypted = await encryptSecretWithPassword(cleanToken, encryptPassword);
    } else {
      next.tokenPlain = cleanToken;
    }
  }

  window.localStorage.setItem(GITHUB_SETTINGS_KEY, JSON.stringify(next));
  return next;
}

export function clearGitHubToken(): void {
  const current = loadGitHubSettings();
  delete current.tokenPlain;
  delete current.tokenEncrypted;
  window.localStorage.setItem(GITHUB_SETTINGS_KEY, JSON.stringify(current));
}

export async function resolveStoredGitHubToken(
  settings: StoredGitHubSettings,
  password?: string
): Promise<{ token: string | null; needsPasswordForEncryptedToken: boolean }> {
  if (settings.tokenPlain) {
    return { token: settings.tokenPlain, needsPasswordForEncryptedToken: false };
  }
  if (settings.tokenEncrypted) {
    if (!password) {
      return { token: null, needsPasswordForEncryptedToken: true };
    }
    const token = await decryptSecretWithPassword(settings.tokenEncrypted, password);
    return { token, needsPasswordForEncryptedToken: false };
  }
  return { token: null, needsPasswordForEncryptedToken: false };
}

function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

async function githubRequest<T>(
  path: string,
  token: string,
  init: RequestInit = {}
): Promise<T> {
  const res = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init.headers ?? {}),
    },
  });

  if (!res.ok) {
    let detail = res.statusText;
    try {
      const errJson = (await res.json()) as { message?: string };
      if (errJson?.message) detail = errJson.message;
    } catch {
      // Ignore parse failure
    }
    if (res.status === 401) {
      throw new Error(`GitHub autentisering misslyckades (401): ${detail}. Kontrollera din token.`);
    }
    if (res.status === 403) {
      throw new Error(
        `Åtkomst nekad (403): ${detail}. Kontrollera att din Fine-Grained PAT har "Contents: Read and write" på detta repo.`
      );
    }
    if (res.status === 404) {
      throw new Error(`Hittades ej (404): ${detail}. Kontrollera ägare, repo och branch.`);
    }
    throw new Error(`GitHub API-fel (${res.status}): ${detail}`);
  }

  return (await res.json()) as T;
}

export async function testGitHubConnection(
  config: GitHubRepoConfig,
  token: string
): Promise<{ branchName: string; commitSha: string; fullName: string }> {
  const repoInfo = await githubRequest<{
    full_name: string;
    permissions?: { push?: boolean };
  }>(`/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.repo)}`, token);

  const branchInfo = await githubRequest<{
    name: string;
    commit: { sha: string };
  }>(
    `/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.repo)}/branches/${encodeURIComponent(config.branch)}`,
    token
  );

  if (repoInfo.permissions && repoInfo.permissions.push === false) {
    throw new Error('Token har endast läsbehörighet. "Contents: Read and write" krävs för att publicera.');
  }

  return {
    fullName: repoInfo.full_name,
    branchName: branchInfo.name,
    commitSha: branchInfo.commit.sha,
  };
}

export function findUnusedProductImages(
  initialProducts: RawProduct[],
  nextProducts: RawProduct[],
  existingImagePaths: Set<string>
): string[] {
  const referencedNext = new Set(nextProducts.flatMap((p) => p.images));
  const candidates = new Set<string>();

  for (const prod of initialProducts) {
    for (const imgPath of prod.images) {
      if (
        imgPath.startsWith('/img/products/') &&
        existingImagePaths.has(imgPath) &&
        !referencedNext.has(imgPath)
      ) {
        candidates.add(imgPath);
      }
    }
  }

  return Array.from(candidates).sort();
}

export interface PublishOptions {
  config: GitHubRepoConfig;
  token: string;
  products: RawProduct[];
  pendingUploads: Map<string, PendingImageUpload>;
  deleteImagePaths?: string[];
  commitMessage: string;
  onProgress?: (message: string) => void;
}

export interface PublishResult {
  commitSha: string;
  commitUrl: string;
  actionsUrl: string;
  uploadedImagesCount: number;
  deletedImagesCount: number;
  cleanedProducts: RawProduct[];
}

export async function publishProductsToGitHub(
  options: PublishOptions
): Promise<PublishResult> {
  const {
    config,
    token,
    products,
    pendingUploads,
    deleteImagePaths = [],
    commitMessage,
    onProgress,
  } = options;

  // Validate all products before writing anything to GitHub
  for (const product of products) {
    const errs = validateProduct(product, products, product.slug);
    if (errs.length > 0) {
      throw new Error(`Valideringsfel i "${product.title || product.slug}": ${errs[0]}`);
    }
  }

  const cleanedProducts = products.map(cleanProductForSave);
  const ownerEnc = encodeURIComponent(config.owner);
  const repoEnc = encodeURIComponent(config.repo);
  const branchEnc = encodeURIComponent(config.branch);

  onProgress?.(`Hämtar aktuell commit för ${config.branch}...`);
  const refData = await githubRequest<{ object: { sha: string } }>(
    `/repos/${ownerEnc}/${repoEnc}/git/ref/heads/${branchEnc}`,
    token
  );
  const headCommitSha = refData.object.sha;

  const commitData = await githubRequest<{ tree: { sha: string } }>(
    `/repos/${ownerEnc}/${repoEnc}/git/commits/${headCommitSha}`,
    token
  );
  const baseTreeSha = commitData.tree.sha;

  const treeEntries: Array<{
    path: string;
    mode: '100644';
    type: 'blob';
    sha: string | null;
  }> = [];

  // Upload only pending images actually referenced by cleanedProducts
  const referencedImages = new Set(cleanedProducts.flatMap((p) => p.images));
  const uploadsToSend = Array.from(pendingUploads.values()).filter((u) =>
    referencedImages.has(u.path)
  );

  for (let i = 0; i < uploadsToSend.length; i++) {
    const upload = uploadsToSend[i];
    onProgress?.(`Laddar upp bild ${i + 1}/${uploadsToSend.length}: ${upload.fileName}...`);
    const blob = await githubRequest<{ sha: string }>(
      `/repos/${ownerEnc}/${repoEnc}/git/blobs`,
      token,
      {
        method: 'POST',
        body: JSON.stringify({
          content: upload.base64,
          encoding: 'base64',
        }),
      }
    );
    const repoPath = `src/assets/${upload.path.replace(/^\/+/, '').replace(/^src\/assets\//, '')}`;
    treeEntries.push({
      path: repoPath,
      mode: '100644',
      type: 'blob',
      sha: blob.sha,
    });
  }

  // Upload updated src/data/products.json
  onProgress?.('Laddar upp src/data/products.json...');
  const productsJsonText = JSON.stringify(cleanedProducts, null, 2) + '\n';
  const jsonBlob = await githubRequest<{ sha: string }>(
    `/repos/${ownerEnc}/${repoEnc}/git/blobs`,
    token,
    {
      method: 'POST',
      body: JSON.stringify({
        content: utf8ToBase64(productsJsonText),
        encoding: 'base64',
      }),
    }
  );
  treeEntries.push({
    path: 'src/data/products.json',
    mode: '100644',
    type: 'blob',
    sha: jsonBlob.sha,
  });

  // Optionally mark deleted unused product images
  for (const imgPath of deleteImagePaths) {
    const repoPath = `src/assets/${imgPath.replace(/^\/+/, '').replace(/^src\/assets\//, '')}`;
    treeEntries.push({
      path: repoPath,
      mode: '100644',
      type: 'blob',
      sha: null,
    });
  }

  onProgress?.('Skapar Git-tree och commit...');
  const treeRes = await githubRequest<{ sha: string }>(
    `/repos/${ownerEnc}/${repoEnc}/git/trees`,
    token,
    {
      method: 'POST',
      body: JSON.stringify({
        base_tree: baseTreeSha,
        tree: treeEntries,
      }),
    }
  );

  const newCommit = await githubRequest<{ sha: string }>(
    `/repos/${ownerEnc}/${repoEnc}/git/commits`,
    token,
    {
      method: 'POST',
      body: JSON.stringify({
        message: commitMessage.trim() || 'Update products via admin UI',
        tree: treeRes.sha,
        parents: [headCommitSha],
      }),
    }
  );

  onProgress?.(`Uppdaterar branch ${config.branch}...`);
  await githubRequest(
    `/repos/${ownerEnc}/${repoEnc}/git/refs/heads/${branchEnc}`,
    token,
    {
      method: 'PATCH',
      body: JSON.stringify({
        sha: newCommit.sha,
        force: false,
      }),
    }
  );

  return {
    commitSha: newCommit.sha,
    commitUrl: `https://github.com/${config.owner}/${config.repo}/commit/${newCommit.sha}`,
    actionsUrl: `https://github.com/${config.owner}/${config.repo}/actions`,
    uploadedImagesCount: uploadsToSend.length,
    deletedImagesCount: deleteImagePaths.length,
    cleanedProducts,
  };
}
