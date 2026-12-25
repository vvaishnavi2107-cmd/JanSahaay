import { Eye } from 'lucide-react';
import type { LangCode } from '../data/langMeta';
import { getAuthVoiceCopy } from '../data/authVoiceCopy';
import type { ResolvedAppCopy } from '../i18n';
import { CoinLoader } from './CoinLoader';
import { GlassCard } from './GlassCard';
import { PhoneAuthPanel, type SignedInPhonePayload } from './PhoneAuthPanel';

interface LocalVaultLockProps {
  copy: ResolvedAppCopy;
  lang: LangCode;
  selectedState: string;
  onPhoneSignedIn: (payload: SignedInPhonePayload) => void;
  onPreviewSchemes: () => void;
}

/**
 * Mandatory Phone Number (+91) OTP Entry Screen.
 * Enforces "1 Phone Number = 1 Unique Profile" — duplicate or fake profiles cannot be created.
 * Offers only a strictly read-only "Preview Schemes" option (no profile creation or saving).
 */
export function LocalVaultLock({
  copy,
  lang,
  selectedState,
  onPhoneSignedIn,
  onPreviewSchemes,
}: LocalVaultLockProps) {
  const ac = getAuthVoiceCopy(lang);

  return (
    <div className="mb-vault-root" role="main" aria-label={ac.mandatoryTitle}>
      <div className="mb-vault-box">
        <div className="mb-vault-brand">
          <CoinLoader size="md" label={copy.brand} />
          <h1 className="brand-serif">{copy.brand}</h1>
          <p className="mb-meta" style={{ margin: 0 }}>
            {copy.tagline}
          </p>
        </div>

        <GlassCard>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <PhoneAuthPanel
              lang={lang}
              selectedState={selectedState}
              onSignedIn={onPhoneSignedIn}
            />

            <div className="mb-or-divider">
              <span>{copy.vaultRecovery.orLabel}</span>
            </div>

            <div className="mb-auth-quick-actions">
              <button
                type="button"
                className="mb-btn mb-btn-ghost"
                style={{ width: '100%' }}
                onClick={onPreviewSchemes}
                data-testid="preview-schemes-btn"
              >
                <Eye size={14} aria-hidden="true" />
                <span>{ac.previewSchemesBtn}</span>
              </button>
              <p className="mb-meta" style={{ margin: 0, textAlign: 'center', fontSize: 11 }}>
                {ac.previewSchemesDesc}
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
