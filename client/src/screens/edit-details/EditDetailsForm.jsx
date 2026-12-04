import { DEPARTMENTS } from '../../data/uiOptions.js';
import { haptic } from '../../lib/telegram.js';

export function EditDetailsForm({ profile, nickname, setNickname, trimmedNick, realName, setRealName,
  department, setDepartment, nicknameRef, realNameRef, deptRef,
  saveError, handleSubmit, canSave, saving, onCancel }) {
  return (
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
  );
}
