'use client';

import { useState } from 'react';

export function CopyLink() {
  const [message, setMessage] = useState('');
  async function copy() {
    const address = window.location.origin + window.location.pathname;
    try {
      await navigator.clipboard.writeText(address);
      setMessage('Link copied.');
    } catch {
      // Clipboard access is blocked on plain-HTTP addresses and by some browsers.
      setMessage(`Copy this link: ${address}`);
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn btn-secondary" onClick={copy}>Copy link</button>
      <p role="status" className="min-w-0 [overflow-wrap:anywhere]">{message}</p>
    </div>
  );
}
