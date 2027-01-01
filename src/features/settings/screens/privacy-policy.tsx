import { LegalDocument } from '../components/legal-document';
import { PRIVACY_POLICY } from '../lib/legal-content';

export default function PrivacyPolicy() {
  return <LegalDocument content={PRIVACY_POLICY} />;
}
