import { type FormEvent, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  LogOut,
  RotateCcw,
  Save,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  DEFAULT_CONFIG,
  formatConfigAsJson,
  isValidHttpUrl,
  saveLiveSiteConfig,
  type NearfaConfig,
} from '../config/appConfig';
import { auth, googleProvider, isAllowedDeveloperUser } from '../firebase';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface DeveloperAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: NearfaConfig;
  lang: Language;
  onConfigPublished: (next: NearfaConfig) => void;
}

export function DeveloperAdminModal({
  isOpen,
  onClose,
  config,
  lang,
  onConfigPublished,
}: DeveloperAdminModalProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');

  const [draft, setDraft] = useState<NearfaConfig>(config);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  const copy = TRANSLATIONS[lang].adminModal;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    setDraft(config);
  }, [config]);

  useEffect(() => {
    if (!isOpen) {
      setAuthError('');
      setSaveError('');
      setSavedFeedback(false);
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const isAuthorized = isAllowedDeveloperUser(user);
  const versionValid = /^[a-zA-Z0-9._-]+$/.test(draft.version.trim()) && draft.version.trim().length <= 32;
  const apkValid = isValidHttpUrl(draft.androidApkUrl);
  const iosValid = isValidHttpUrl(draft.iosPwaUrl);
  const canonicalValid = isValidHttpUrl(draft.canonicalUrl);
  const canSave = isAuthorized && versionValid && apkValid && iosValid && canonicalValid && !saving;

  const jsonSnippet = formatConfigAsJson(draft);

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError(copy.authErrorFallback);
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError('');
    setSaveError('');
    await signOut(auth);
  };

  const handleSavePublish = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSave) {
      return;
    }
    setSaving(true);
    setSaveError('');
    try {
      const published = await saveLiveSiteConfig(draft);
      onConfigPublished(published);
      setSavedFeedback(true);
      window.setTimeout(() => setSavedFeedback(false), 2800);
    } catch {
      setSaveError(copy.saveError);
    } finally {
      setSaving(false);
    }
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(jsonSnippet);
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2200);
    } catch {
      setCopiedJson(false);
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonSnippet], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'appConfig.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleFillDefaults = () => {
    setDraft(DEFAULT_CONFIG);
    setSavedFeedback(false);
    setSaveError('');
  };

  const inputClass =
    'w-full min-h-[44px] px-4 rounded-xl bg-[#EDE4D7] dark:bg-[#1E1916] text-[#342519] dark:text-[#E8DFD5] text-sm font-mono border border-transparent dark:border-[#3D322B] focus:border-[#4A3525] dark:focus:border-[#D8B98E] focus:outline-none';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#342519]/45 dark:bg-black/70 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl bg-[#FAF6F0] dark:bg-[#27201C] text-[#342519] dark:text-[#E8DFD5] shadow-warm-lg border border-transparent dark:border-[#3D322B] max-h-[92vh] overflow-y-auto">
        <div
          className="sm:hidden w-10 h-1.5 rounded-full bg-[#DDD1C0] dark:bg-[#4A3C33] mx-auto mt-3"
          aria-hidden="true"
        />

        <div className="p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[#755846] dark:text-[#B9AA9B]">{copy.kicker}</span>
              <h2
                id="admin-modal-title"
                className="font-display text-2xl font-bold text-[#4A3525] dark:text-[#F3ECE3]"
              >
                {copy.title}
              </h2>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {user && (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="min-h-[44px] px-3 rounded-xl text-xs font-medium text-[#5C4033] dark:text-[#E8DFD5] hover:bg-[#EDE4D7] dark:hover:bg-[#352C26] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.signOut}</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label={copy.closeAria}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#5C4033] dark:text-[#E8DFD5] hover:bg-[#EDE4D7] dark:hover:bg-[#352C26] transition-colors cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {!authReady ? (
            <div className="py-8 text-center text-sm text-[#755846] dark:text-[#B9AA9B]">
              ...
            </div>
          ) : !user ? (
            <div className="flex flex-col gap-5">
              <p className="text-sm leading-relaxed text-[#5C4033] dark:text-[#C9BBB0]">
                {copy.authIntro}
              </p>

              {authError && (
                <p
                  className="flex items-center gap-2 rounded-2xl bg-[#EDE4D7] dark:bg-[#332622] px-4 py-3 text-xs font-medium text-[#8B2E24] dark:text-[#E5988B]"
                  role="alert"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{authError}</span>
                </p>
              )}

              <div>
                <button
                  type="button"
                  disabled={signingIn}
                  onClick={handleGoogleSignIn}
                  className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#4A3525] hover:bg-[#5C4033] dark:bg-[#E8DFD5] dark:hover:bg-[#FAF6F0] text-[#FAF6F0] dark:text-[#1E1916] text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  <span>{signingIn ? copy.signingInBtn : copy.googleSignInBtn}</span>
                </button>
              </div>
            </div>
          ) : !isAuthorized ? (
            <div className="flex flex-col gap-4 rounded-2xl bg-[#EDE4D7] dark:bg-[#2F2420] p-5 border border-[#DDD1C0] dark:border-[#4A352E]">
              <div className="flex items-center gap-2.5 text-[#8B2E24] dark:text-[#E5988B]">
                <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-base font-bold">{copy.unauthorizedTitle}</h3>
              </div>
              <p className="text-sm text-[#5C4033] dark:text-[#C9BBB0] leading-relaxed">
                {copy.unauthorizedDesc}{' '}
                <span className="font-mono font-medium text-[#4A3525] dark:text-[#F3ECE3]" dir="ltr">
                  {user.email}
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#4A3525] hover:bg-[#5C4033] dark:bg-[#E8DFD5] dark:hover:bg-[#FAF6F0] text-[#FAF6F0] dark:text-[#1E1916] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copy.switchAccountBtn}
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FAF6F0] dark:bg-[#1E1916] text-[#4A3525] dark:text-[#E8DFD5] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copy.signOut}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSavePublish} className="flex flex-col gap-5">
              <div className="rounded-2xl bg-[#EDE4D7] dark:bg-[#332A24] px-4 py-3 text-xs text-[#4A3525] dark:text-[#E8DFD5] flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span>{copy.signedInAs}</span>
                  <span className="font-mono font-semibold" dir="ltr">
                    {user.email}
                  </span>
                </div>
                <span className="text-[#755846] dark:text-[#B9AA9B]">{copy.cloudBanner}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="cfg-version"
                    className="text-sm font-medium text-[#4A3525] dark:text-[#F3ECE3]"
                  >
                    {copy.versionLabel}
                  </label>
                  <input
                    id="cfg-version"
                    type="text"
                    value={draft.version}
                    onChange={(event) => setDraft({ ...draft, version: event.target.value })}
                    placeholder="v1.2"
                    dir="ltr"
                    className={inputClass}
                  />
                  {!versionValid && (
                    <span className="flex items-center gap-1.5 text-xs text-[#8B2E24] dark:text-[#E5988B]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{copy.versionError}</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="cfg-date"
                    className="text-sm font-medium text-[#4A3525] dark:text-[#F3ECE3]"
                  >
                    {copy.releaseDateLabel}
                  </label>
                  <input
                    id="cfg-date"
                    type="date"
                    value={draft.releaseDate}
                    onChange={(event) => setDraft({ ...draft, releaseDate: event.target.value })}
                    dir="ltr"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cfg-apk"
                  className="text-sm font-medium text-[#4A3525] dark:text-[#F3ECE3]"
                >
                  {copy.apkUrlLabel}
                </label>
                <input
                  id="cfg-apk"
                  type="url"
                  value={draft.androidApkUrl}
                  onChange={(event) => setDraft({ ...draft, androidApkUrl: event.target.value })}
                  placeholder="https://github.com/user/nearfa/releases/latest/download/nearfa.apk"
                  dir="ltr"
                  className={inputClass}
                />
                {!apkValid && (
                  <span className="flex items-center gap-1.5 text-xs text-[#8B2E24] dark:text-[#E5988B]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.urlError}</span>
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cfg-ios"
                  className="text-sm font-medium text-[#4A3525] dark:text-[#F3ECE3]"
                >
                  {copy.iosUrlLabel}
                </label>
                <input
                  id="cfg-ios"
                  type="url"
                  value={draft.iosPwaUrl}
                  onChange={(event) => setDraft({ ...draft, iosPwaUrl: event.target.value })}
                  placeholder="https://nearfa.app/"
                  dir="ltr"
                  className={inputClass}
                />
                {!iosValid && (
                  <span className="flex items-center gap-1.5 text-xs text-[#8B2E24] dark:text-[#E5988B]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.urlError}</span>
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cfg-canonical"
                  className="text-sm font-medium text-[#4A3525] dark:text-[#F3ECE3]"
                >
                  {copy.canonicalLabel}
                </label>
                <input
                  id="cfg-canonical"
                  type="url"
                  value={draft.canonicalUrl}
                  onChange={(event) => setDraft({ ...draft, canonicalUrl: event.target.value })}
                  dir="ltr"
                  className={inputClass}
                />
                {!canonicalValid && (
                  <span className="flex items-center gap-1.5 text-xs text-[#8B2E24] dark:text-[#E5988B]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.canonicalError}</span>
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cfg-note"
                  className="text-sm font-medium text-[#4A3525] dark:text-[#F3ECE3]"
                >
                  {copy.noteLabel}
                </label>
                <input
                  id="cfg-note"
                  type="text"
                  maxLength={240}
                  value={draft.releaseNoteAr}
                  onChange={(event) => setDraft({ ...draft, releaseNoteAr: event.target.value })}
                  placeholder={copy.notePlaceholder}
                  className="w-full min-h-[44px] px-4 rounded-xl bg-[#EDE4D7] dark:bg-[#1E1916] text-[#342519] dark:text-[#E8DFD5] text-sm border border-transparent dark:border-[#3D322B] focus:border-[#4A3525] dark:focus:border-[#D8B98E] focus:outline-none"
                />
              </div>

              {saveError && (
                <p
                  className="flex items-center gap-1.5 text-xs font-medium text-[#8B2E24] dark:text-[#E5988B]"
                  role="alert"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{saveError}</span>
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={!canSave}
                  className="min-h-[46px] px-6 py-2.5 rounded-2xl bg-[#4A3525] hover:bg-[#5C4033] dark:bg-[#E8DFD5] dark:hover:bg-[#FAF6F0] disabled:bg-[#DDD1C0] dark:disabled:bg-[#352C26] disabled:text-[#755846] text-[#FAF6F0] dark:text-[#1E1916] text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
                >
                  {savedFeedback ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{copy.appliedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{saving ? copy.savingBtn : copy.applyBtn}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleFillDefaults}
                  className="min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#EDE4D7] hover:bg-[#E3D7C6] dark:bg-[#352C26] dark:hover:bg-[#423730] text-[#4A3525] dark:text-[#E8DFD5] text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{copy.resetBtn}</span>
                </button>
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t border-[#DDD1C0] dark:border-[#3D322B]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-sm font-semibold text-[#4A3525] dark:text-[#F3ECE3]">
                      {copy.jsonTitle}
                    </h3>
                    <span className="text-xs text-[#755846] dark:text-[#B9AA9B]">
                      {copy.jsonHintPrefix}{' '}
                      <span className="font-mono" dir="ltr">
                        src/config/appConfig.json
                      </span>{' '}
                      {copy.jsonHintSuffix}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyJson}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#EDE4D7] hover:bg-[#E3D7C6] dark:bg-[#352C26] dark:hover:bg-[#423730] text-[#4A3525] dark:text-[#E8DFD5] text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedJson ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.copiedJson}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.copyJson}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadJson}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#EDE4D7] hover:bg-[#E3D7C6] dark:bg-[#352C26] dark:hover:bg-[#423730] text-[#4A3525] dark:text-[#E8DFD5] text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.downloadJson}</span>
                    </button>
                  </div>
                </div>

                <pre
                  dir="ltr"
                  className="w-full overflow-x-auto rounded-2xl bg-[#342519] dark:bg-[#14100E] text-[#FAF6F0] p-4 text-xs leading-relaxed font-mono border border-transparent dark:border-[#3D322B]"
                >
                  <code>{jsonSnippet}</code>
                </pre>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
