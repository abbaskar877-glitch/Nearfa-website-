import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  isAllowedDeveloperUser,
  OperationType,
} from '../firebase';
import defaultConfigJson from './appConfig.json';

export interface NearfaConfig {
  appName: string;
  version: string;
  releaseDate: string;
  releaseNoteAr: string;
  androidApkUrl: string;
  iosPwaUrl: string;
  canonicalUrl: string;
}

const SITE_CONFIG_PATH = 'siteConfig';
const SITE_CONFIG_DOC_ID = 'main';

export const DEFAULT_CONFIG: NearfaConfig = {
  appName: defaultConfigJson.appName,
  version: defaultConfigJson.version,
  releaseDate: defaultConfigJson.releaseDate,
  releaseNoteAr: defaultConfigJson.releaseNoteAr,
  androidApkUrl: defaultConfigJson.androidApkUrl,
  iosPwaUrl: defaultConfigJson.iosPwaUrl,
  canonicalUrl: defaultConfigJson.canonicalUrl,
};

export function sanitizeConfig(raw: Partial<NearfaConfig>): NearfaConfig {
  const version =
    typeof raw.version === 'string' && /^[a-zA-Z0-9._-]+$/.test(raw.version.trim())
      ? raw.version.trim().slice(0, 32)
      : DEFAULT_CONFIG.version;
  const releaseDate =
    typeof raw.releaseDate === 'string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(raw.releaseDate.trim())
      ? raw.releaseDate.trim()
      : DEFAULT_CONFIG.releaseDate;
  const releaseNoteAr =
    typeof raw.releaseNoteAr === 'string'
      ? raw.releaseNoteAr.trim().slice(0, 240)
      : DEFAULT_CONFIG.releaseNoteAr;
  const androidApkUrl =
    typeof raw.androidApkUrl === 'string' && isValidHttpUrl(raw.androidApkUrl)
      ? raw.androidApkUrl.trim().slice(0, 500)
      : DEFAULT_CONFIG.androidApkUrl;
  const iosPwaUrl =
    typeof raw.iosPwaUrl === 'string' && isValidHttpUrl(raw.iosPwaUrl)
      ? raw.iosPwaUrl.trim().slice(0, 500)
      : DEFAULT_CONFIG.iosPwaUrl;
  const canonicalUrl =
    typeof raw.canonicalUrl === 'string' && isValidHttpUrl(raw.canonicalUrl)
      ? raw.canonicalUrl.trim().slice(0, 500)
      : DEFAULT_CONFIG.canonicalUrl;
  const appName =
    typeof raw.appName === 'string' && raw.appName.trim().length > 0
      ? raw.appName.trim().slice(0, 80)
      : DEFAULT_CONFIG.appName;

  return {
    appName,
    version,
    releaseDate,
    releaseNoteAr,
    androidApkUrl,
    iosPwaUrl,
    canonicalUrl,
  };
}

export async function fetchLiveSiteConfig(): Promise<{
  config: NearfaConfig;
  fromCloud: boolean;
}> {
  const fullPath = `${SITE_CONFIG_PATH}/${SITE_CONFIG_DOC_ID}`;
  try {
    const snap = await getDoc(doc(db, SITE_CONFIG_PATH, SITE_CONFIG_DOC_ID));
    if (!snap.exists()) {
      return { config: DEFAULT_CONFIG, fromCloud: false };
    }
    const data = snap.data() as Partial<NearfaConfig>;
    return { config: sanitizeConfig(data), fromCloud: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, fullPath);
  }
}

export async function saveLiveSiteConfig(next: NearfaConfig): Promise<NearfaConfig> {
  const currentUser = auth.currentUser;
  if (!isAllowedDeveloperUser(currentUser) || !currentUser) {
    throw new Error('UNAUTHORIZED_DEVELOPER');
  }

  const sanitized = sanitizeConfig(next);
  const fullPath = `${SITE_CONFIG_PATH}/${SITE_CONFIG_DOC_ID}`;

  try {
    await setDoc(doc(db, SITE_CONFIG_PATH, SITE_CONFIG_DOC_ID), {
      appName: sanitized.appName,
      version: sanitized.version,
      releaseDate: sanitized.releaseDate,
      releaseNoteAr: sanitized.releaseNoteAr,
      androidApkUrl: sanitized.androidApkUrl,
      iosPwaUrl: sanitized.iosPwaUrl,
      canonicalUrl: sanitized.canonicalUrl,
      updatedByUid: currentUser.uid,
      updatedAt: serverTimestamp(),
    });
    return sanitized;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, fullPath);
  }
}

export function isValidHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length < 8 || trimmed.length > 500) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isPlaceholderApkUrl(url: string): boolean {
  return url.includes('your-username/nearfa');
}

export function formatConfigAsJson(config: NearfaConfig): string {
  const sanitized = sanitizeConfig(config);
  return JSON.stringify(sanitized, null, 2);
}
