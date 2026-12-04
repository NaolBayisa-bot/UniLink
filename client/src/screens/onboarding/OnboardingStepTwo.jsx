import { DEPARTMENTS } from '../../data/uiOptions.js';
import { haptic } from '../../lib/telegram.js';

export function OnboardingStepTwo({ realName, setRealName, trimmedRealName, department, setDepartment, deptMenuOpen, setDeptMenuOpen, isStep2Valid, setStep }) {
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
