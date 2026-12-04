import React, { useState } from 'react';
import { ProfileActions } from './profile/ProfileActions.jsx';
import { ProfileDetailsCard } from './profile/ProfileDetailsCard.jsx';
import { ProfileHeader } from './profile/ProfileHeader.jsx';
import { PrivacyGuide } from './profile/PrivacyGuide.jsx';
import { ProfileSheets } from './profile/ProfileSheets.jsx';

export function ProfileScreen({ profile, onEditDetails, onChangeEmoji, onShowToast }) {
  const [sheet, setSheet] = useState(null); // 'avatar' | 'safety' | 'help'

  return (
    <div className="flex flex-col w-full pb-6 space-y-space-lg">
      <ProfileHeader profile={profile} onOpenAvatar={() => setSheet('avatar')} />

      <ProfileDetailsCard profile={profile} onEditDetails={onEditDetails} />

      <PrivacyGuide />

      <ProfileActions onOpenSheet={setSheet} />

      <div className="text-center pt-1">
        <p className="font-label-sm text-label-sm text-outline">
          Unilink Campus Network • Version 2.4.0
        </p>
      </div>

      <ProfileSheets
        profile={profile}
        sheet={sheet}
        setSheet={setSheet}
        onChangeEmoji={onChangeEmoji}
        onShowToast={onShowToast}
      />
    </div>
  );
}
