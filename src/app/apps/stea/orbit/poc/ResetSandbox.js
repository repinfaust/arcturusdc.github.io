'use client';

import { useState } from 'react';
import { isOrbitOwner } from '@/lib/orbit/owner';

export const CONFIRM_WORD = 'RESET';

/** The typed confirmation. No state of its own, so its rules can be tested directly. */
export function ResetConfirm({ text, onText, onCancel, onConfirm }) {
  const ready = text === CONFIRM_WORD;
  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) onConfirm();
      }}
    >
      <label htmlFor="reset-confirm" className="text-sm text-neutral-700">
        Deletes all sandbox records and demo organisations. Type {CONFIRM_WORD}
      </label>
      <input
        id="reset-confirm"
        value={text}
        onChange={(e) => onText(e.target.value)}
        autoComplete="off"
        autoFocus
        className="w-24 rounded-lg border border-neutral-400 px-2 py-2 text-sm"
      />
      <button type="submit" disabled={!ready} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed">
        Reset
      </button>
      <button type="button" onClick={onCancel} className="px-3 py-2 text-sm text-neutral-700 hover:text-neutral-900">
        Cancel
      </button>
    </form>
  );
}

/** Shown to the verified owner only. The server checks the owner and the confirmation again (D-SITE-126). */
export default function ResetSandbox({ user, onReset }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  if (!isOrbitOwner({ authenticated: !!user, user })) return null;
  const close = () => {
    setOpen(false);
    setText('');
  };
  if (open) {
    return <ResetConfirm text={text} onText={setText} onCancel={close} onConfirm={() => { close(); onReset(); }} />;
  }
  return (
    <button onClick={() => setOpen(true)} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium">
      Reset Sandbox
    </button>
  );
}
