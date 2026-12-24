import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import contact from '../../data/content/contact.json';

export function CopyEmail({ secondary = false, showAddress = false }: { secondary?: boolean; showAddress?: boolean }) {
  const [result, setResult] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function copyEmailAddress() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setResult('copied');
    } catch {
      setResult('failed');
    }
  }

  return (
    <div className="email-copy">
      <button type="button" className={`button ${secondary ? 'button-secondary' : 'button-primary'}`}
        onClick={copyEmailAddress}>
        {result === 'copied' ? <Check size={17} /> : <Copy size={17} />}
        {result === 'copied' ? 'Copied' : 'Copy email'}
      </button>
      {showAddress && <span className="email-address">{contact.email}</span>}
      <span role="status" className="copy-status">
        {result === 'copied' ? 'Email copied.' : result === 'failed' ? `Copy manually: ${contact.email}` : ''}
      </span>
    </div>
  );
}
