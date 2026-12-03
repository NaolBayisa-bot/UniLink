import React, { useEffect, useRef, useState } from 'react';
import { DEPARTMENTS } from '../data/uiOptions.js';
import { haptic, useTelegramBackButton } from '../lib/telegram.js';

export function EditDetailsScreen({ profile, focusField, onSave, onCancel }) {
  const [nickname, setNickname] = useState(profile.nickname);
  const [realName, setRealName] = useState(profile.realName);
  const [department, setDepartment] = useState(profile.department);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const nicknameRef = useRef(null);
  const realNameRef = useRef(null);
  const deptRef = useRef(null);

  useTelegramBackButton(true, onCancel);

  useEffect(() => {
    if (focusField === 'nickname') nicknameRef.current?.focus();
    else if (focusField === 'realName') realNameRef.current?.focus();
    else if (focusField === 'department') deptRef.current?.focus();
  }, [focusField]);

  const trimmedNick = nickname.trim();
  const trimmedName = realName.trim();
  const isValid = trimmedNick.length >= 2 && trimmedNick.length <= 30 && trimmedName.length >= 2;
  const isDirty =
    trimmedNick !== profile.nickname ||
    trimmedName !== profile.realName ||
    department !== profile.department;

  const canSave = isValid && isDirty && !saving;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSave) return;
    haptic('success');
    setSaving(true);
    setSaveError('');
    try {
      await onSave({
        ...profile,
        nickname: trimmedNick,
        realName: trimmedName,
        department,
      });
    } catch (error) {
      setSaveError(error.message || 'Could not save your changes. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-surface pt-safe pb-safe">
      <div className="flex flex-col w-full px-margin pb-space-xl">
        {/* Top Navigation Header */}
        <header className="flex flex-col gap-space-xs pt-space-xs pb-space-md">
          <div className="flex items-center justify-between mb-space-xs">
            <button
              type="button"
              aria-label="Go back"
              onClick={() => {
                haptic('light');
                onCancel();
              }}
              className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-on-surface-variant active:bg-surface-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
            </button>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-md text-label-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-tertiary-container animate-pulse" />
              Campus Verified
            </span>
          </div>
          <div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Edit your details
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
              Update your campus display information.
            </p>
          </div>
        </header>

        <form className="flex flex-col gap-space-lg w-full" onSubmit={handleSubmit}>
          {saveError && (
            <p role="alert" className="font-label-md text-label-md text-error">
              {saveError}
            </p>
          )}
          <div className="w-full bg-surface-container-lowest rounded-lg p-space-md shadow-[0_8px_24px_rgba(139,124,246,0.08)] flex flex-col gap-space-lg">
            {/* Nickname */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  className="font-subhead-sm text-subhead-sm text-on-surface-variant"
                  htmlFor="edit-nickname"
                >
                  Nickname
                </label>
                <span
                  className={`font-label-sm text-label-sm ${
                    nickname.length >= 30 ? 'text-secondary' : 'text-on-surface-variant'
                  }`}
                >
                  {trimmedNick.length}/30
                </span>
              </div>
              <div className="relative w-full">
                <input
                  ref={nicknameRef}
                  id="edit-nickname"
                  type="text"
                  maxLength={30}
                  placeholder="Enter nickname"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="w-full h-[52px] px-space-md pr-10 rounded-xl bg-surface-container-lowest text-on-surface font-body-lg text-body-lg shadow-sm focus:outline-none focus:shadow-[0_0_0_3px_rgba(114,99,219,0.25)] transition-all placeholder:text-outline"
                />
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center pointer-events-none text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    sentiment_satisfied
                  </span>
                </div>
              </div>
              <p className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1.5 pl-0.5">
                <span className="material-symbols-outlined text-[15px] text-primary">public</span>
                Shown to everyone browsing campus profiles.
              </p>
            </div>

            {/* Real name */}
            <div className="flex flex-col gap-1.5">
              <label
                className="font-subhead-sm text-subhead-sm text-on-surface-variant"
                htmlFor="edit-realname"
              >
                Real name
              </label>
              <div className="relative w-full">
                <input
                  ref={realNameRef}
                  id="edit-realname"
                  type="text"
                  placeholder="Legal name on ID"
                  value={realName}
                  onChange={(e) => setRealName(e.target.value)}
                  className="w-full h-[52px] px-space-md pr-10 rounded-xl bg-surface-container-lowest text-on-surface font-body-lg text-body-lg shadow-sm focus:outline-none focus:shadow-[0_0_0_3px_rgba(114,99,219,0.25)] transition-all placeholder:text-outline"
                />
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center pointer-events-none text-on-surface-variant">
                  <span className="material-symbols-outlined text-[20px]">badge</span>
                </div>
              </div>
              <p className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1.5 pl-0.5">
                <span className="material-symbols-outlined text-[15px] text-tertiary-container">
                  verified_user
                </span>
                Must match your official student ID.
              </p>
            </div>

            {/* Department */}
            <div className="flex flex-col gap-1.5">
              <label
                className="font-subhead-sm text-subhead-sm text-on-surface-variant"
                htmlFor="edit-department"
              >
                Department
              </label>
              <div className="relative w-full">
                <select
                  ref={deptRef}
                  id="edit-department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full h-[52px] pl-space-md pr-11 rounded-xl bg-surface-container-lowest text-on-surface font-body-lg text-body-lg shadow-sm appearance-none focus:outline-none focus:shadow-[0_0_0_3px_rgba(114,99,219,0.25)] transition-all cursor-pointer"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center pointer-events-none text-on-surface-variant">
                  <span className="material-symbols-outlined text-[22px]">
                    keyboard_arrow_down
                  </span>
                </div>
              </div>
              <p className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1.5 pl-0.5">
                <span className="material-symbols-outlined text-[15px] text-secondary">school</span>
                Helps find classmates in your faculty.
              </p>
            </div>

            {/* Gender (Locked) */}
            <div className="flex flex-col gap-1.5 opacity-90">
              <div className="flex items-center justify-between">
                <label className="font-subhead-sm text-subhead-sm text-on-surface-variant">
                  Gender
                </label>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[12px]">lock</span>
                  Fixed ID
                </span>
              </div>
              <div className="relative w-full">
                <input
                  type="text"
                  disabled
                  value={profile.gender}
                  className="w-full h-[52px] px-space-md rounded-xl bg-surface-container text-on-surface-variant font-body-lg text-body-lg cursor-not-allowed select-none shadow-none"
                />
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center text-outline">
                  <span className="material-symbols-outlined text-[20px] material-symbols-filled">
                    lock
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 pl-0.5 text-on-surface-variant">
                <span className="material-symbols-outlined text-[14px]">info</span>
                <span className="font-label-md text-label-md">
                  This can&apos;t be changed. Contact campus admin for updates.
                </span>
              </div>
            </div>
          </div>

          {/* Campus Privacy Guard */}
          <div className="w-full bg-surface-container-high rounded-xl p-space-md flex items-start gap-3 shadow-sm">
            <div className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 text-primary">
              <span className="material-symbols-outlined text-[20px] material-symbols-filled">
                privacy_tip
              </span>
            </div>
            <div className="flex flex-col gap-0.5 pt-0.5">
              <span className="font-subhead-sm text-subhead-sm text-on-surface">
                Campus Privacy Guard
              </span>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Your <strong className="font-subhead-sm text-on-surface">real name</strong> and{' '}
                <strong className="font-subhead-sm text-on-surface">department</strong> are shown
                only to students you match with.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-space-sm pt-space-xs">
            <button
              type="submit"
              disabled={!canSave}
              className="w-full h-[52px] rounded-full bg-primary text-on-primary font-subhead-lg text-subhead-lg flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(139,124,246,0.35)] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {saving ? (
                <>
                  <span className="inline-block w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[20px]">check</span>
                  <span>Save changes</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                haptic('light');
                onCancel();
              }}
              className="w-full h-11 rounded-full text-on-surface-variant font-subhead-lg text-subhead-lg flex items-center justify-center hover:bg-surface-container active:scale-[0.98] transition-all cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
