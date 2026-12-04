import React, { useRef, useState } from 'react';
import { OnboardingStepOne } from './onboarding/OnboardingStepOne.jsx';
import { OnboardingStepTwo } from './onboarding/OnboardingStepTwo.jsx';
import { OnboardingStepThree } from './onboarding/OnboardingStepThree.jsx';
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

  if (step === 1) return <OnboardingStepOne
    nickname={nickname} setNickname={setNickname} trimmedNickname={trimmedNickname}
    nicknameRef={nicknameRef} gender={gender} setGender={setGender}
    isStep1Valid={isStep1Valid} setStep={setStep}
  />;

  if (step === 2) return <OnboardingStepTwo
    realName={realName} setRealName={setRealName} trimmedRealName={trimmedRealName}
    department={department} setDepartment={setDepartment} deptMenuOpen={deptMenuOpen}
    setDeptMenuOpen={setDeptMenuOpen} isStep2Valid={isStep2Valid} setStep={setStep}
  />;

  return <OnboardingStepThree
    nickname={nickname} trimmedNickname={trimmedNickname} gender={gender}
    trimmedRealName={trimmedRealName} department={department} saving={saving}
    saveError={saveError} handleFinish={handleFinish} setStep={setStep}
  />;
}
