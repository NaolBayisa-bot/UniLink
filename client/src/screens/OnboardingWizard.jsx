import React, { useRef, useState } from 'react';
import { DEPARTMENTS } from '../data/uiOptions.js';
import { haptic, useTelegramBackButton } from '../lib/telegram.js';

export function OnboardingWizard({ initialProfile, onComplete }) {
  const [step, setStep] = useState(1);
  const [nickname, setNickname] = useState(initialProfile.nickname || '');
  const [gender, setGender] = useState(initialProfile.gender || '');
  const [realName, setRealName] = useState(initialProfile.realName || '');
  const [department, setDepartment] = useState(initialProfile.department || '');
  const [deptMenuOpen, setDeptMenuOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const nicknameRef = useRef(null);

  const trimmedNickname = nickname.trim();
  const isStep1Valid = trimmedNickname.length >= 2 && trimmedNickname.length <= 30 && Boolean(gender);
  const trimmedRealName = realName.trim();
  const isStep2Valid = trimmedRealName.length >= 2 && Boolean(department);

  useTelegramBackButton(step > 1, () => {
    haptic('light');
    setStep((prev) => Math.max(1, prev - 1));
  });

  const handleFinish = async () => {
    if (saving) return;
    haptic('success');
    setSaving(true);
    setSaveError('');
    try {
      await onComplete({
        ...initialProfile,
        nickname: trimmedNickname,
        gender,
        realName: trimmedRealName,
        department,
      });
    } catch (error) {
      setSaveError(error.message || 'Could not save your profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (step === 1) {
    return (
      <div className="w-full max-w-[390px] min-h-screen flex flex-col relative bg-surface mx-auto">
        <div aria-hidden="true" className="w-full h-[56px] shrink-0 pointer-events-none pt-safe" />
        <main className="flex-1 flex flex-col relative w-full px-margin pb-safe bg-surface">
          <div className="flex flex-col w-full pb-28">
            {/* Top Progress Indicator */}
            <div className="flex flex-col w-full">
              <div className="flex items-center justify-between mb-2">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Step 1 of 3
                </span>
                <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary font-bold">
                  <span>✨ Profile Setup</span>
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 w-full h-1.5">
                <div className="h-full rounded-full bg-primary transition-all duration-300" />
                <div className="h-full rounded-full bg-surface-container-highest" />
                <div className="h-full rounded-full bg-surface-container-highest" />
              </div>
            </div>

            {/* Header */}
            <div className="mt-6 mb-6">
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight flex items-center gap-2">
                <span>Let&apos;s set you up</span>
                <span className="text-2xl animate-bounce">👋</span>
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1.5 leading-relaxed">
                Pick a nickname. It&apos;s the only thing people see before you match.
              </p>
            </div>

            {/* Form */}
            <form
              className="flex flex-col w-full space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                if (isStep1Valid) {
                  haptic('light');
                  setStep(2);
                }
              }}
            >
              {/* Nickname */}
              <div className="flex flex-col w-full">
                <div className="flex items-center justify-between mb-2">
                  <label
                    className="font-subhead-sm text-subhead-sm text-on-surface"
                    htmlFor="onboarding-nickname"
                  >
                    Nickname
                  </label>
                  <span className="font-label-sm text-label-sm text-tertiary font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[13px] material-symbols-filled">
                      verified_user
                    </span>
                    Campus Safe
                  </span>
                </div>

                <div className="relative w-full h-14 bg-surface-container-lowest rounded-2xl px-4 flex items-center justify-between shadow-sm focus-within:shadow-md focus-within:bg-surface-container-low transition-all duration-200">
                  <input
                    ref={nicknameRef}
                    id="onboarding-nickname"
                    type="text"
                    maxLength={30}
                    autoComplete="off"
                    placeholder="Choose a nickname"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="w-full h-full bg-transparent font-subhead-lg text-subhead-lg text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none pr-3"
                  />
                  <div className="flex items-center gap-2 shrink-0">
                    {nickname.length > 0 && (
                      <button
                        type="button"
                        aria-label="Clear text"
                        onClick={() => {
                          setNickname('');
                          nicknameRef.current?.focus();
                        }}
                        className="text-on-surface-variant/60 hover:text-on-surface transition-colors p-1 flex items-center justify-center cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">cancel</span>
                      </button>
                    )}
                    <span
                      className={`font-label-sm text-label-sm font-medium ${
                        trimmedNickname.length >= 2 ? 'text-on-surface-variant' : 'text-error'
                      }`}
                    >
                      {trimmedNickname.length}/30
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-1.5 px-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    2 to 30 characters
                  </span>
                  <span className="font-label-sm text-label-sm text-primary font-semibold">
                    Keep it cute &amp; friendly
                  </span>
                </div>
              </div>

              {/* Gender Cards */}
              <div className="flex flex-col w-full">
                <div className="flex items-center justify-between mb-2.5">
                  <label className="font-subhead-sm text-subhead-sm text-on-surface">I am</label>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Used for smart pairing
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 w-full">
                  {[
                    { value: 'male', label: 'Male', dorm: 'Dorm A & West', emoji: '🙋‍♂️' },
                    { value: 'female', label: 'Female', dorm: 'Dorm B & East', emoji: '🙋‍♀️' },
                  ].map((option) => {
                    const selected = gender === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          haptic('light');
                          setGender(option.value);
                        }}
                        className={`relative p-5 rounded-3xl text-center flex flex-col items-center justify-center transition-all duration-200 group active:scale-[0.98] cursor-pointer ${
                          selected
                            ? 'bg-surface-container-high shadow-md'
                            : 'bg-surface-container-lowest shadow-sm hover:shadow'
                        }`}
                      >
                        <div
                          className={`w-16 h-16 rounded-full flex items-center justify-center mb-1 transition-transform group-hover:scale-105 ${
                            selected ? 'bg-surface-container-lowest shadow-sm' : 'bg-surface-container'
                          }`}
                        >
                          <span className="text-4xl select-none" role="img" aria-label={option.value}>
                            {option.emoji}
                          </span>
                        </div>
                        <span
                          className={`font-subhead-lg text-subhead-lg mt-2 ${
                            selected ? 'text-primary font-bold' : 'text-on-surface'
                          }`}
                        >
                          {option.label}
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">
                          {option.dorm}
                        </span>
                        {selected && (
                          <div className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm">
                            <span className="material-symbols-outlined text-[15px] font-bold">check</span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3.5 p-3.5 rounded-2xl bg-surface-container flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0 text-on-surface text-base">
                    <span>🔒</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface text-xs leading-tight">
                    <strong className="font-semibold text-on-surface">Heads up:</strong> you
                    can&apos;t change this later for verified matching.
                  </p>
                </div>
              </div>
            </form>

            {/* Campus Vibe Pill Strip */}
            <div className="mt-6 p-4 rounded-2xl bg-surface-container-low flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-sm font-bold">
                  <span>✨</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-subhead-sm text-subhead-sm text-on-surface">
                    Campus Radius Active
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Connected with 1,420 students today
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-primary text-xl">bolt</span>
            </div>

            {/* Bottom Pinned Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 max-w-[390px] mx-auto px-margin pb-6 pb-safe pt-3 bg-gradient-to-t from-surface via-surface/95 to-transparent pointer-events-auto z-40">
              <button
                type="button"
                disabled={!isStep1Valid}
                onClick={() => {
                  haptic('light');
                  setStep(2);
                }}
                className="w-full h-[52px] rounded-full bg-primary hover:bg-primary-container text-on-primary font-subhead-lg text-subhead-lg flex items-center justify-center gap-2 shadow-lg shadow-primary/25 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>Continue</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
              <p className="font-label-sm text-label-sm text-on-surface-variant text-center mt-2.5 flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-[13px] text-tertiary material-symbols-filled">
                  lock
                </span>
                <span>Your real name stays private until you match.</span>
              </p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="w-full max-w-[390px] min-h-screen flex flex-col relative bg-surface mx-auto">
        <div aria-hidden="true" className="w-full h-[56px] shrink-0 pointer-events-none pt-safe" />
        <main className="flex-1 flex flex-col relative w-full px-margin pb-safe bg-surface">
          <div className="flex flex-col w-full pb-32">
            {/* Progress Header */}
            <div className="flex flex-col gap-space-xs mt-2 mb-space-md">
              <div className="flex items-center justify-between text-on-surface-variant font-label-md text-label-md">
                <span className="text-on-surface-variant font-subhead-sm text-subhead-sm">
                  Step 2 of 3
                </span>
                <span className="inline-flex items-center gap-1 bg-surface-container px-2.5 py-1 rounded-full text-primary font-label-md text-label-md">
                  <span>✨</span> Profile Setup
                </span>
              </div>
              <div className="flex items-center gap-2 w-full pt-1">
                <div className="h-2 flex-1 rounded-full bg-primary shadow-sm" />
                <div className="h-2 flex-1 rounded-full bg-primary shadow-sm" />
                <div className="h-2 flex-1 rounded-full bg-surface-container-highest" />
              </div>
            </div>

            {/* Screen Heading */}
            <div className="flex flex-col gap-1 mb-space-lg">
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                A little about you ✨
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-1.5">
                Only people you match with will see this.
              </p>
            </div>

            {/* Form Fields */}
            <div className="flex flex-col gap-space-lg">
              {/* Real Name */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label
                    className="font-subhead-sm text-subhead-sm text-on-surface"
                    htmlFor="onboarding-realname"
                  >
                    Real name
                  </label>
                  <span className="inline-flex items-center gap-1 text-primary font-label-sm text-label-sm bg-surface-container px-2 py-0.5 rounded-full">
                    <span className="material-symbols-outlined text-[13px] leading-none">lock</span>
                    Private until match
                  </span>
                </div>
                <div className="relative w-full">
                  <input
                    id="onboarding-realname"
                    type="text"
                    placeholder="Your full name"
                    value={realName}
                    onChange={(e) => setRealName(e.target.value)}
                    className="w-full h-[52px] bg-surface-container-lowest text-on-surface font-body-lg text-body-lg px-4 pr-11 rounded-[16px] outline-none shadow-sm focus:shadow-md transition-all placeholder:text-outline"
                  />
                  {trimmedRealName.length >= 2 && (
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-tertiary flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-[20px] material-symbols-filled">
                        check_circle
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Department Dropdown */}
              <div className="flex flex-col gap-1.5">
                <label className="font-subhead-sm text-subhead-sm text-on-surface">
                  Department
                </label>
                <button
                  type="button"
                  aria-expanded={deptMenuOpen}
                  onClick={() => {
                    haptic('light');
                    setDeptMenuOpen((prev) => !prev);
                  }}
                  className="w-full h-[52px] bg-surface-container-lowest px-4 rounded-[16px] flex items-center justify-between shadow-sm cursor-pointer select-none active:scale-[0.99] transition-transform"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-primary text-[20px]">school</span>
                    <span className="font-body-lg text-body-lg text-on-surface font-medium">
                      {department}
                    </span>
                  </div>
                  <span
                    className={`material-symbols-outlined text-primary transition-transform duration-200 ${
                      deptMenuOpen ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>

                {deptMenuOpen && (
                  <div className="w-full bg-surface-container-lowest rounded-[20px] shadow-lg p-2 flex flex-col gap-1 mt-1">
                    {DEPARTMENTS.map((dept) => {
                      const isSelected = dept === department;
                      return (
                        <button
                          key={dept}
                          type="button"
                          onClick={() => {
                            haptic('light');
                            setDepartment(dept);
                            setDeptMenuOpen(false);
                          }}
                          className={`flex items-center justify-between px-3.5 rounded-full cursor-pointer select-none transition-colors ${
                            isSelected
                              ? 'py-3 bg-surface-container-highest'
                              : 'py-2.5 hover:bg-surface-container-low'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                isSelected ? 'bg-primary' : 'bg-transparent'
                              }`}
                            />
                            <span
                              className={
                                isSelected
                                  ? 'font-subhead-sm text-subhead-sm text-primary font-bold'
                                  : 'font-body-md text-body-md text-on-surface'
                              }
                            >
                              {dept}
                            </span>
                          </div>
                          {isSelected && (
                            <span className="material-symbols-outlined text-primary text-[20px]">
                              check
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Privacy Info Card */}
              <div className="bg-surface-container rounded-lg p-space-md flex flex-col gap-3 relative overflow-hidden">
                <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-secondary-container/30 rounded-full blur-xl pointer-events-none" />
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-[18px]">verified_user</span>
                  </div>
                  <h3 className="font-subhead-lg text-subhead-lg text-on-surface font-bold tracking-tight">
                    Who sees this?
                  </h3>
                </div>
                <div className="flex flex-col gap-2.5 pt-0.5">
                  <div className="flex items-start gap-2.5">
                    <span className="text-base shrink-0 leading-5">💖</span>
                    <div className="flex flex-col">
                      <span className="font-subhead-sm text-subhead-sm text-on-surface leading-tight">
                        At a match only
                      </span>
                      <span className="font-body-md text-body-md text-on-surface-variant">
                        Your real name and department become visible
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-base shrink-0 leading-5">🔒</span>
                    <div className="flex flex-col">
                      <span className="font-subhead-sm text-subhead-sm text-on-surface leading-tight">
                        Never shown while browsing
                      </span>
                      <span className="font-body-md text-body-md text-on-surface-variant">
                        Classmates only see your alias and vibe tags
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pinned Bottom Navigation Actions */}
            <div className="fixed bottom-0 left-0 right-0 max-w-[390px] mx-auto px-margin pb-safe pt-3 bg-surface/95 backdrop-blur-md z-40">
              <div className="flex items-center gap-3 w-full pb-4">
                <button
                  type="button"
                  onClick={() => {
                    haptic('light');
                    setStep(1);
                  }}
                  className="w-[32%] h-[52px] rounded-full bg-surface-container-highest text-primary font-subhead-lg text-subhead-lg flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!isStep2Valid}
                  onClick={() => {
                    haptic('light');
                    setStep(3);
                  }}
                  className="w-[68%] h-[52px] rounded-full bg-primary text-on-primary font-subhead-lg text-subhead-lg flex items-center justify-center gap-2 shadow-md transition-transform active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Continue</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[390px] min-h-screen flex flex-col relative bg-surface mx-auto">
      <div aria-hidden="true" className="w-full h-[56px] shrink-0 pointer-events-none pt-safe" />
      <main className="flex-1 flex flex-col relative w-full px-margin pb-safe bg-surface">
        <div className="flex flex-col w-full relative pb-10">
          {/* Decorative Ambient Confetti & Sparkles */}
          <div className="absolute -top-3 left-1 pointer-events-none select-none flex gap-2 items-center opacity-85">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-secondary-fixed-dim transform rotate-12" />
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary transform -rotate-45" />
            <span className="inline-block w-2 h-2 rounded-full bg-tertiary-fixed-dim" />
            <span className="text-secondary font-headline-sm leading-none ml-1">✨</span>
          </div>
          <div className="absolute -top-4 right-2 pointer-events-none select-none flex gap-2 items-center opacity-85">
            <span className="text-primary font-headline-sm leading-none mr-0.5">✨</span>
            <span className="inline-block w-2 h-2 rounded-full bg-primary-container" />
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-secondary-fixed transform rotate-45" />
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-tertiary-fixed" />
          </div>

          {/* Stepper Top Bar */}
          <div className="flex flex-col gap-2.5 w-full pt-1">
            <div className="flex items-center justify-between">
              <span className="font-label-md text-label-md text-on-surface-variant font-medium">
                Step 3 of 3
              </span>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-surface-container rounded-full shadow-sm">
                <span className="font-label-sm text-label-sm text-primary font-bold">
                  Profile Setup
                </span>
                <span className="text-xs">✨</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 w-full mt-0.5">
              <div className="h-2 rounded-full bg-primary" />
              <div className="h-2 rounded-full bg-primary" />
              <div className="h-2 rounded-full bg-primary" />
            </div>
          </div>

          {/* Header */}
          <div className="flex flex-col gap-1 mt-5">
            <div className="flex items-center gap-2">
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                You&apos;re almost in
              </h1>
              <span className="text-2xl animate-bounce" style={{ animationDuration: '2s' }}>
                🎉
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Here&apos;s how your info is shared, step by step.
            </p>
          </div>

          {/* Privacy Reveal Ladder Card */}
          <div className="flex flex-col mt-5 p-5 bg-surface-container-lowest rounded-lg shadow-xl shadow-primary/10 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-28 h-28 bg-surface-container rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-sm leading-none material-symbols-filled">
                  shield
                </span>
              </div>
              <span className="font-subhead-sm text-subhead-sm text-on-surface font-bold tracking-tight">
                Privacy by default
              </span>
            </div>

            <div className="relative flex flex-col gap-5 pl-1">
              <div className="absolute left-[19px] top-6 bottom-6 w-0.5 border-l-2 border-dotted border-primary-fixed-dim pointer-events-none" />

              <div className="flex items-start gap-3.5 relative z-10">
                <div className="w-10 h-10 shrink-0 rounded-full bg-surface-container flex items-center justify-center shadow-sm">
                  <span className="text-base select-none">🌱</span>
                </div>
                <div className="flex flex-col pt-0.5">
                  <span className="font-subhead-lg text-subhead-lg text-on-surface font-bold">
                    Browsing
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    People see only your nickname.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 relative z-10">
                <div className="w-10 h-10 shrink-0 rounded-full bg-secondary-fixed flex items-center justify-center shadow-sm">
                  <span className="text-base select-none">💜</span>
                </div>
                <div className="flex flex-col pt-0.5">
                  <span className="font-subhead-lg text-subhead-lg text-on-surface font-bold">
                    You match
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    They see your real name and department.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 relative z-10">
                <div className="w-10 h-10 shrink-0 rounded-full bg-tertiary-fixed flex items-center justify-center shadow-sm">
                  <span className="text-base select-none">🔓</span>
                </div>
                <div className="flex flex-col pt-0.5">
                  <span className="font-subhead-lg text-subhead-lg text-on-surface font-bold">
                    You both share contact
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    They see your Telegram @username.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Summary Card */}
          <div className="flex flex-col mt-4 p-5 bg-surface-container-lowest rounded-lg shadow-xl shadow-primary/10">
            <div className="flex items-center justify-between pb-3">
              <h2 className="font-subhead-lg text-subhead-lg text-on-surface font-bold">
                Your profile summary
              </h2>
              <span className="font-label-sm text-label-sm text-tertiary bg-tertiary-fixed/40 px-2 py-0.5 rounded-full font-bold">
                Verified
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between py-2 px-3 rounded-full bg-surface-container-low">
                <span className="font-body-md text-body-md text-on-surface-variant">Nickname</span>
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-subhead-sm text-subhead-sm text-on-surface font-bold truncate">
                    {trimmedNickname}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="font-subhead-sm text-subhead-sm text-primary hover:text-on-primary-fixed-variant font-bold cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between py-2 px-3 rounded-full bg-surface-container-low">
                <span className="font-body-md text-body-md text-on-surface-variant">Gender</span>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <span className="font-subhead-sm text-subhead-sm text-on-surface font-bold">
                      {gender === 'male' ? 'Male' : 'Female'}
                    </span>
                    <span className="material-symbols-outlined text-[13px] text-on-surface-variant material-symbols-filled">
                      lock
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="font-subhead-sm text-subhead-sm text-primary hover:text-on-primary-fixed-variant font-bold cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between py-2 px-3 rounded-full bg-surface-container-low">
                <span className="font-body-md text-body-md text-on-surface-variant">Name</span>
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-subhead-sm text-subhead-sm text-on-surface font-bold truncate">
                    {trimmedRealName}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="font-subhead-sm text-subhead-sm text-primary hover:text-on-primary-fixed-variant font-bold cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between py-2 px-3 rounded-full bg-surface-container-low">
                <span className="font-body-md text-body-md text-on-surface-variant">Department</span>
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-subhead-sm text-subhead-sm text-on-surface font-bold truncate">
                    {department}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="font-subhead-sm text-subhead-sm text-primary hover:text-on-primary-fixed-variant font-bold cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="flex flex-col items-center gap-2.5 mt-6 mb-2">
            <button
              type="button"
              disabled={saving}
              onClick={handleFinish}
              className="w-full h-[52px] rounded-full bg-primary text-on-primary font-subhead-lg text-subhead-lg font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/25 active:scale-[0.98] transition-transform duration-150 cursor-pointer"
            >
              <span>{saving ? 'Saving profile…' : 'Start discovering'}</span>
              <span className="material-symbols-outlined text-lg leading-none">arrow_forward</span>
            </button>
            {saveError && (
              <p role="alert" className="font-label-md text-label-md text-error text-center">
                {saveError}
              </p>
            )}
            <div className="flex items-center gap-1.5 px-2">
              <span className="material-symbols-outlined text-xs text-on-surface-variant material-symbols-filled">
                tune
              </span>
              <p className="font-label-sm text-label-sm text-on-surface-variant text-center">
                You can adjust your privacy settings anytime in Profile.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
