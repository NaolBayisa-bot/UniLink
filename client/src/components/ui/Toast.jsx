import React from 'react';

export function Toast({ toast }) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 inset-x-0 z-[80] flex justify-center px-4 pointer-events-none"
    >
      <div className="pointer-events-auto animate-fade-in inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-inverse-surface text-inverse-on-surface shadow-[0_8px_24px_rgba(29,23,50,0.22)] font-subhead-sm text-subhead-sm max-w-[340px]">
        <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim material-symbols-filled shrink-0">
          {toast.icon || 'check_circle'}
        </span>
        <span className="truncate">{toast.message}</span>
      </div>
    </div>
  );
}
