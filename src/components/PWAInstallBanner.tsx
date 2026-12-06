import { useState } from 'react';
import { Check, Copy, Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallBar() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showAPKGuide, setShowAPKGuide] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const appUrl =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://ais-pre-wuxt32by457squuaazx7ym-590773736747.asia-east1.run.app';

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#F2F5FC] border border-[#0F2B6B]/15 flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5 text-[#0F2B6B]" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-slate-900">
              Install on Android or Package as an APK
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              VidyaQuest works offline as a Progressive Web App and is ready to package into an Android APK.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!isInstalled && isInstallable && (
            <button
              type="button"
              onClick={install}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F2B6B] text-white text-xs font-semibold hover:bg-[#173A8C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Install App
            </button>
          )}

          {!isInstalled && isIOS && (
            <button
              type="button"
              onClick={() => setShowIOSGuide(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Install on iOS
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowAPKGuide(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-[#FAF9F6] text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            How to Build APK
          </button>
        </div>
      </div>

      {/* iOS Safari Install Guide Modal */}
      {showIOSGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 id="ios-install-title" className="font-display text-lg font-semibold text-slate-900">
                Install on iPhone / iPad
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ol className="text-sm text-slate-600 space-y-2 list-decimal pl-4">
              <li>Tap the <strong>Share</strong> icon in your Safari toolbar.</li>
              <li>Scroll down and choose <strong>Add to Home Screen</strong>.</li>
              <li>Tap <strong>Add</strong> to launch VidyaQuest full-screen.</li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-[#0F2B6B] text-white text-sm font-semibold hover:bg-[#173A8C] cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* APK Conversion Guide Modal */}
      {showAPKGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="apk-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 id="apk-guide-title" className="font-display text-xl font-semibold text-slate-900">
                Turn VidyaQuest into an Android APK
              </h3>
              <button
                type="button"
                onClick={() => setShowAPKGuide(false)}
                aria-label="Close"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              VidyaQuest includes a compliant Web App Manifest, 192px &amp; 512px maskable PNG icons, and offline service worker caching—everything required to generate an Android APK.
            </p>

            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-slate-200 space-y-2">
              <div className="text-xs font-semibold text-slate-900">
                Option 1 · Instant APK via PWABuilder (No Android Studio needed)
              </div>
              <ol className="text-xs text-slate-600 space-y-1.5 list-decimal pl-4 leading-relaxed">
                <li>Copy your shared VidyaQuest app URL below.</li>
                <li>Open <strong>pwabuilder.com</strong>, paste the URL, and click <strong>Start</strong>.</li>
                <li>Click <strong>Package for Stores</strong> → <strong>Android</strong> → <strong>Generate Package</strong> to download your signed APK/AAB zip.</li>
              </ol>
              <div className="pt-2 flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={appUrl}
                  aria-label="App URL"
                  className="flex-1 h-9 px-3 rounded-lg border border-slate-300 bg-white text-xs font-mono text-slate-700"
                />
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#0F2B6B] text-white text-xs font-semibold hover:bg-[#173A8C] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy URL
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-slate-200 space-y-1.5">
              <div className="text-xs font-semibold text-slate-900">
                Option 2 · Build from GitHub using Capacitor or Bubblewrap
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Export the project from Google AI Studio, push it to GitHub, run <code className="font-mono bg-white px-1 py-0.5 rounded border border-slate-200">npm run build</code>, and wrap <code className="font-mono bg-white px-1 py-0.5 rounded border border-slate-200">dist/</code> with Capacitor (<code className="font-mono bg-white px-1 py-0.5 rounded border border-slate-200">npx cap add android</code>) or Bubblewrap CLI to compile an APK in GitHub Actions.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAPKGuide(false)}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-xl bg-amber-900 px-3.5 py-2 text-xs font-semibold text-white shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5" />
      <span>Offline Mode · Curated Quiz Bank Available</span>
    </div>
  );
}
