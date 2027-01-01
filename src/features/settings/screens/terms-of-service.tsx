import { LegalDocument } from '../components/legal-document';
import { TERMS_OF_SERVICE } from '../lib/legal-content';

export default function TermsOfService() {
  return <LegalDocument content={TERMS_OF_SERVICE} />;
}
