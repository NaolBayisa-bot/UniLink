import React, { useEffect, useRef } from 'react';

export function BottomSheet({
  open,
  onClose,
  titleId,
  children,
  containerClassName = '',
}) {
  const sheetRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const prevFocused = document.activeElement;
    const focusTimer = setTimeout(() => {
      if (sheetRef.current) {
        const focusable = sheetRef.current.querySelector(
          'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable && typeof focusable.focus === 'function') {
          focusable.focus();
        }
      }
    }, 30);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex flex-col justify-end items-center">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#0f0a1e]/45 backdrop-blur-[3px] animate-fade-in"
      />
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative z-10 w-full max-w-[390px] bg-surface-container-lowest rounded-t-[28px] pt-3 pb-8 px-6 pb-safe shadow-[0_-8px_32px_rgba(29,23,50,0.18),0_12px_32px_rgba(139,124,246,0.16)] flex flex-col animate-sheet-up ${containerClassName}`}
      >
        <div
          aria-hidden="true"
          className="w-10 h-1.5 bg-outline-variant/60 rounded-full mx-auto mb-4 shrink-0"
        />
        {children}
      </div>
    </div>
  );
}
