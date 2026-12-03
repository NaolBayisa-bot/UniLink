import React, { useState } from 'react';
import { BottomSheet } from '../ui/BottomSheet.jsx';
import { haptic } from '../../lib/telegram.js';

export function MatchMenuSheet({
  open,
  nickname,
  onClose,
  onChooseUnmatch,
  onChooseBlock,
  onChooseReport,
}) {
  return (
    <BottomSheet open={open} onClose={onClose} titleId="match-menu-title">
      {/* Header */}
      <div className="flex items-center justify-between pb-3.5 mb-1">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[20px]">shield</span>
          </div>
          <div>
            <h3
              id="match-menu-title"
              className="font-headline-md text-headline-md text-on-surface leading-tight"
            >
              {nickname}
            </h3>
            <p className="font-subhead-sm text-subhead-sm text-on-surface-variant">
              Safety &amp; Connection Settings
            </p>
          </div>
        </div>
        <div className="w-7 h-7 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant">
          <span className="material-symbols-outlined text-[16px]">lock</span>
        </div>
      </div>

      {/* Action Items */}
      <div className="flex flex-col space-y-1 mb-5">
        <button
          type="button"
          onClick={() => {
            haptic('light');
            onChooseUnmatch();
          }}
          className="group w-full flex items-center p-3 rounded-DEFAULT transition-all duration-200 active:scale-[0.99] hover:bg-surface-container-low text-left cursor-pointer"
        >
          <div className="w-11 h-11 rounded-full bg-surface-container-highest flex items-center justify-center text-primary mr-3.5 flex-shrink-0 group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-[22px]">heart_broken</span>
          </div>
          <div className="flex-1 min-w-0 pr-2">
            <span className="block font-subhead-lg text-subhead-lg text-on-surface">Unmatch</span>
            <span className="block font-body-md text-body-md text-on-surface-variant truncate">
              End this match. You can match again later.
            </span>
          </div>
          <span className="material-symbols-outlined text-outline text-[20px] group-hover:translate-x-0.5 transition-transform flex-shrink-0">
            chevron_right
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            haptic('light');
            onChooseBlock();
          }}
          className="group w-full flex items-center p-3 rounded-DEFAULT transition-all duration-200 active:scale-[0.99] hover:bg-surface-container-low text-left cursor-pointer"
        >
          <div className="w-11 h-11 rounded-full bg-error-container/60 flex items-center justify-center text-error mr-3.5 flex-shrink-0 group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-[22px]">block</span>
          </div>
          <div className="flex-1 min-w-0 pr-2">
            <span className="block font-subhead-lg text-subhead-lg text-on-surface">Block</span>
            <span className="block font-body-md text-body-md text-on-surface-variant truncate">
              You won&apos;t see each other anymore.
            </span>
          </div>
          <span className="material-symbols-outlined text-outline text-[20px] group-hover:translate-x-0.5 transition-transform flex-shrink-0">
            chevron_right
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            haptic('light');
            onChooseReport();
          }}
          className="group w-full flex items-center p-3 rounded-DEFAULT transition-all duration-200 active:scale-[0.99] hover:bg-surface-container-low text-left cursor-pointer"
        >
          <div className="w-11 h-11 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary mr-3.5 flex-shrink-0 group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-[22px]">flag</span>
          </div>
          <div className="flex-1 min-w-0 pr-2">
            <span className="block font-subhead-lg text-subhead-lg text-on-surface">Report</span>
            <span className="block font-body-md text-body-md text-on-surface-variant truncate">
              Tell us what went wrong.
            </span>
          </div>
          <span className="material-symbols-outlined text-outline text-[20px] group-hover:translate-x-0.5 transition-transform flex-shrink-0">
            chevron_right
          </span>
        </button>
      </div>

      {/* Cancel */}
      <button
        type="button"
        onClick={onClose}
        className="w-full h-[52px] rounded-full bg-surface-container-high text-primary font-subhead-lg text-subhead-lg flex items-center justify-center transition-transform active:scale-[0.98] hover:bg-surface-container-highest cursor-pointer"
      >
        Cancel
      </button>
    </BottomSheet>
  );
}

export function UnmatchConfirmSheet({ open, nickname, onClose, onConfirm }) {
  const [submitting, setSubmitting] = useState(false);

  const handleConfirm = () => {
    if (submitting) return;
    haptic('warning');
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onConfirm();
    }, 350);
  };

  return (
    <BottomSheet open={open} onClose={onClose} titleId="unmatch-dialog-title">
      <div className="flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full bg-secondary-fixed/50 flex items-center justify-center text-3xl mx-auto mb-3 shadow-[0_4px_16px_rgba(255,174,218,0.25)]">
          <span className="inline-block">💔</span>
        </div>

        <h2
          id="unmatch-dialog-title"
          className="font-headline-md text-headline-md text-on-surface text-center mb-2 tracking-tight"
        >
          Unmatch {nickname}?
        </h2>

        <p className="font-body-md text-body-md text-on-surface-variant text-center max-w-xs mx-auto mb-6 leading-relaxed">
          You&apos;ll lose access to their details. You can both match again later.
        </p>

        <div className="w-full flex flex-col gap-2.5">
          <button
            type="button"
            disabled={submitting}
            onClick={handleConfirm}
            className="w-full h-[52px] rounded-full bg-error text-on-error font-subhead-lg text-subhead-lg flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(186,26,26,0.25)] transition-all active:scale-[0.98] hover:opacity-95 disabled:opacity-80 cursor-pointer"
          >
            <span
              className={`material-symbols-outlined text-[20px] ${
                submitting ? 'animate-spin' : ''
              }`}
            >
              {submitting ? 'progress_activity' : 'heart_broken'}
            </span>
            <span>{submitting ? 'Unmatching...' : 'Unmatch'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full h-[52px] rounded-full bg-surface-container text-on-surface font-subhead-lg text-subhead-lg flex items-center justify-center transition-all active:scale-[0.98] hover:bg-surface-container-high cursor-pointer"
          >
            Cancel
          </button>
        </div>

        <div className="flex items-center gap-1.5 mt-4 text-on-surface-variant/70 font-label-sm text-label-sm">
          <span className="material-symbols-outlined text-[13px]">lock</span>
          <span>Discreet • {nickname} won&apos;t receive a direct notification</span>
        </div>
      </div>
    </BottomSheet>
  );
}

export function BlockConfirmSheet({ open, nickname, onClose, onConfirm }) {
  const [submitting, setSubmitting] = useState(false);

  const handleConfirm = () => {
    if (submitting) return;
    haptic('warning');
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onConfirm();
    }, 350);
  };

  return (
    <BottomSheet open={open} onClose={onClose} titleId="block-dialog-title">
      <div className="flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full bg-error-container/70 flex items-center justify-center mx-auto mb-3 shadow-inner">
          <span aria-label="No entry" className="text-3xl select-none" role="img">
            ⛔
          </span>
        </div>

        <h2
          id="block-dialog-title"
          className="font-headline-md text-headline-md text-on-surface mb-2 tracking-tight"
        >
          Block {nickname}?
        </h2>

        <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mx-auto mb-6 leading-relaxed">
          You won&apos;t see each other in Unilink anymore. This also ends your match and removes
          your shared chat history.
        </p>

        <div className="w-full flex flex-col gap-2.5">
          <button
            type="button"
            disabled={submitting}
            onClick={handleConfirm}
            className="w-full h-[52px] rounded-full bg-error text-on-error font-subhead-lg text-subhead-lg flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(186,26,26,0.25)] active:scale-[0.98] transition-transform disabled:opacity-80 cursor-pointer"
          >
            <span
              className={`material-symbols-outlined text-[20px] material-symbols-filled ${
                submitting ? 'animate-spin' : ''
              }`}
            >
              {submitting ? 'progress_activity' : 'block'}
            </span>
            <span>{submitting ? 'Blocking...' : `Block ${nickname}`}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full h-[52px] rounded-full bg-surface-container-high text-on-surface font-subhead-lg text-subhead-lg flex items-center justify-center active:scale-[0.98] transition-transform hover:bg-surface-container-highest cursor-pointer"
          >
            Cancel
          </button>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-on-surface-variant/80">
          <span className="material-symbols-outlined text-[16px] text-tertiary">verified_user</span>
          <span className="font-label-sm text-label-sm">
            Discreet • {nickname} won&apos;t be notified
          </span>
        </div>
      </div>
    </BottomSheet>
  );
}

export function ReportSheet({ open, nickname, onClose, onSubmitReport }) {
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = reason.trim().length > 0 && !submitting;

  const handleClose = () => {
    setReason('');
    setSubmitting(false);
    onClose();
  };

  const handleSend = () => {
    if (!canSubmit) return;
    haptic('warning');
    setSubmitting(true);
    setTimeout(() => {
      const submittedText = reason.trim();
      setReason('');
      setSubmitting(false);
      onSubmitReport(submittedText);
    }, 450);
  };

  return (
    <BottomSheet open={open} onClose={handleClose} titleId="report-dialog-title">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-error-container/70 flex items-center justify-center text-error">
            <span className="material-symbols-outlined text-[20px] material-symbols-filled">
              flag
            </span>
          </div>
          <div>
            <h2 id="report-dialog-title" className="font-headline-md text-headline-md text-on-surface">
              Report {nickname}
            </h2>
            <p className="font-label-md text-label-md text-on-surface-variant">
              Anonymous • Keep our campus community safe
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close modal"
          onClick={handleClose}
          className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface active:scale-95 transition-transform cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>

      {/* Form Area */}
      <div className="flex flex-col gap-1.5 w-full">
        <label
          htmlFor="report-reason"
          className="font-subhead-sm text-subhead-sm text-on-surface flex items-center justify-between"
        >
          <span>Reason details</span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">Required</span>
        </label>
        <div className="w-full rounded-2xl bg-surface-container-low p-3.5 focus-within:bg-surface-container-lowest transition-all duration-200 shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)]">
          <textarea
            id="report-reason"
            rows={4}
            maxLength={1000}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="What happened? Please share details to help us investigate politely and fairly."
            className="w-full bg-transparent border-0 outline-none resize-none font-body-md text-body-md text-on-surface placeholder:text-outline/70 min-h-[110px]"
          />
        </div>
        <div className="flex justify-end items-center pr-1 mt-0.5">
          <span className="font-label-sm text-label-sm text-outline">{reason.length} / 1000</span>
        </div>
      </div>

      {/* Information Callout */}
      <div className="bg-surface-container rounded-DEFAULT p-3.5 flex items-start gap-3 mt-3 mb-5 text-primary">
        <div className="flex-shrink-0 mt-0.5">
          <span className="material-symbols-outlined text-[20px] material-symbols-filled">
            verified_user
          </span>
        </div>
        <div className="flex flex-col text-on-surface">
          <span className="font-subhead-sm text-subhead-sm text-primary">Safe &amp; Disconnect</span>
          <p className="font-body-md text-body-md text-on-surface-variant text-[13px] leading-relaxed mt-0.5">
            Submitting this report immediately unmatches you, mutes notifications, and forwards the
            details to our student safety team for expedited review.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2.5 w-full">
        <button
          type="button"
          disabled={!canSubmit}
          onClick={handleSend}
          className={`w-full h-[52px] rounded-full font-subhead-lg text-subhead-lg flex items-center justify-center gap-2 transition-all duration-200 ${
            canSubmit
              ? 'bg-primary text-on-primary shadow-[0_4px_14px_rgba(139,124,246,0.35)] active:scale-[0.98] cursor-pointer'
              : 'bg-primary-fixed-dim text-on-primary-fixed-variant/50 cursor-not-allowed select-none'
          }`}
        >
          <span className={`material-symbols-outlined text-[20px] ${submitting ? 'animate-spin' : ''}`}>
            {submitting ? 'progress_activity' : 'send'}
          </span>
          <span>{submitting ? 'Submitting...' : 'Send report'}</span>
        </button>

        <button
          type="button"
          onClick={handleClose}
          className="w-full h-[52px] rounded-full font-subhead-lg text-subhead-lg flex items-center justify-center bg-surface-container-high text-on-surface hover:bg-surface-container-highest active:scale-[0.98] transition-all duration-150 cursor-pointer"
        >
          Cancel
        </button>
      </div>

      <div className="flex items-center justify-center gap-1.5 mt-3 text-on-surface-variant">
        <span className="material-symbols-outlined text-[14px] text-tertiary">lock</span>
        <span className="font-label-sm text-label-sm text-outline">
          Confidential • Campus Safety Policy Compliant
        </span>
      </div>
    </BottomSheet>
  );
}
