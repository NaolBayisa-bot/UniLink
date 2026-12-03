import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MatchCelebration } from './components/features/MatchCelebration.jsx';
import { TabBar } from './components/TabBar.jsx';
import { Toast } from './components/ui/Toast.jsx';
import { SessionProvider, useSession } from './app/providers/session-provider.jsx';
import { TelegramProvider } from './app/providers/telegram-provider.jsx';
import { ToastProvider } from './app/providers/toast-provider.jsx';
import { getMatchContactState } from './data/uiOptions.js';
import {
  getInitialColorScheme,
  initTelegramApp,
} from './lib/telegram.js';
import { DiscoverScreen } from './screens/DiscoverScreen.jsx';
import { EditDetailsScreen } from './screens/EditDetailsScreen.jsx';
import { MatchDetailScreen } from './screens/MatchDetailScreen.jsx';
import { MatchesScreen } from './screens/MatchesScreen.jsx';
import { OnboardingWizard } from './screens/OnboardingWizard.jsx';
import { ProfileScreen } from './screens/ProfileScreen.jsx';
import { SplashScreen } from './screens/SplashScreen.jsx';
import {
  AccountDisabledState,
  OfflineState,
  OpenInTelegramState,
  SessionExpiredState,
} from './screens/SystemStates.jsx';

function toProfile(me, previous = {}) {
  return {
    ...previous,
    nickname: me.nickname || '',
    gender: me.gender || '',
    realName: me.real_name || '',
    department: me.department || '',
    classYear: previous.classYear || '',
    emoji: previous.emoji || '✨',
    telegramUsername: me.telegram_username || '',
    hasPublicUsername: Boolean(me.telegram_username),
  };
}

function toMatch(row) {
  const timestamp = row.matched_at ? Date.parse(row.matched_at) : 0;
  return {
    id: row.match_id,
    otherUserId: row.other_user.id,
    nickname: row.other_user.nickname,
    emoji: '✨',
    avatarGradient: 'from-primary-fixed to-secondary-fixed',
    matchedTimestamp: Number.isNaN(timestamp) ? 0 : timestamp,
    matchedLabel: 'Matched recently',
    unread: false,
    myContactShared: row.i_shared_contact,
    theirContactShared: row.they_shared_contact,
    hasPublicUsername: false,
  };
}

// Internal page component that wraps session + telegram + toast providers.
function AppShell() {
  const { token, login, loginDevelopment, logout, updateUser, api } = useSession();

  // --- Route state ---
  const [route, setRoute] = useState('splash');

  const [activeTab, setActiveTab] = useState('discover');
  const [selectedMatchId, setSelectedMatchId] = useState(null);
  const [editFocusField, setEditFocusField] = useState(null);

  // --- Data state (from API) ---
  const [profile, setProfile] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [matches, setMatches] = useState([]);
  const [celebrationMatch, setCelebrationMatch] = useState(null);
  const [toast, setToast] = useState(null);
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [colorScheme, setColorScheme] = useState(getInitialColorScheme);

  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, icon = 'check_circle') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ message, icon });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  // --- Telegram + theme init ---
  useEffect(() => {
    const cleanup = initTelegramApp((nextScheme) => {
      setColorScheme(nextScheme);
    });
    return cleanup;
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', colorScheme === 'dark');
    }
  }, [colorScheme]);

  // --- Network detection ---
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const loadMatches = useCallback(async () => {
    const rows = await api.matches.getMatches();
    const nextMatches = rows.map(toMatch);
    setMatches(nextMatches);
    return nextMatches;
  }, [api]);

  const loadCandidates = useCallback(async () => {
    const rows = await api.browse.getBrowse();
    const nextCandidates = rows.map((candidate) => ({
      id: candidate.id,
      nickname: candidate.nickname,
      emoji: '✨',
      avatarGradient: 'from-primary-fixed to-secondary-fixed',
      subtitle: candidate.created_at ? 'Joined recently' : '',
      isNew: false,
      online: false,
      liked: false,
    }));
    setCandidates(nextCandidates);
    return nextCandidates;
  }, [api]);

  const handleAuthError = useCallback((err) => {
    if (err?.status === 401) {
      logout();
      setRoute('expired');
      return;
    }
    if (err?.status === 403) {
      logout();
      setRoute('disabled');
      return;
    }
    showToast(err?.message || 'Could not connect to UniLink', 'error');
  }, [logout, showToast]);

  useEffect(() => {
    if (!token) return undefined;
    let active = true;
    const loadAccount = async () => {
      try {
        const me = await api.profile.getMe();
        if (!active) return;
        setProfile((previous) => toProfile(me, previous || {}));
        updateUser(me);
        if (me.profile_complete) {
          setRoute('main');
          const results = await Promise.allSettled([loadCandidates(), loadMatches()]);
          if (active && results.some((result) => result.status === 'rejected')) {
            const failure = results.find((result) => result.status === 'rejected');
            handleAuthError(failure.reason);
          }
        } else {
          setRoute('onboarding');
        }
      } catch (err) {
        if (active) handleAuthError(err);
      }
    };
    loadAccount();
    return () => { active = false; };
  }, [token, api, updateUser, loadCandidates, loadMatches, handleAuthError]);

  // --- Login handler (Telegram initData) ---
  const handleTelegramLogin = useCallback(async () => {
    const tg = window.Telegram?.WebApp;
    const initData = tg?.initData || '';
    if (!initData) {
      setRoute('not_in_telegram');
      return;
    }
    const result = await login(initData);
    if (result.ok) {
      setProfile((previous) => toProfile(result.user, previous || {}));
      setRoute(result.user.profile_complete ? 'main' : 'onboarding');
    } else {
      if (result.state === 'account_disabled') setRoute('disabled');
      else if (result.state === 'network') setRoute('offline');
      else setRoute('expired');
    }
  }, [login]);

  const handleDevelopmentLogin = useCallback(async (account) => {
    const result = await loginDevelopment(account);
    if (!result.ok) {
      if (result.state === 'network') setRoute('offline');
      throw new Error(result.message || 'Development sign-in is unavailable.');
    }
    setProfile((previous) => toProfile(result.user, previous || {}));
    setRoute(result.user.profile_complete ? 'main' : 'onboarding');
  }, [loginDevelopment]);


  // Local contact-state helper for derived UI state.
  const hasMatchNotification = useMemo(
    () =>
      matches.some((m) => {
        const s = getMatchContactState(m);
        return s === 'new' || s === 'your_turn';
      }),
    [matches]
  );

  const selectedMatch = useMemo(
    () => matches.find((m) => m.id === selectedMatchId) || null,
    [matches, selectedMatchId]
  );

  const handleLikeCandidate = useCallback(async (candidate) => {
    // Optimistic update
    setCandidates((prev) =>
      prev.map((c) => (c.id === candidate.id ? { ...c, liked: true } : c))
    );

    try {
      const data = await api.likes.likeUser(candidate.id);

      if (data.matched) {
        const matchedProfile = {
          id: data.match_id,
          otherUserId: candidate.id,
          nickname: candidate.nickname,
          emoji: candidate.emoji,
          avatarGradient: candidate.avatarGradient,
          matchedTimestamp: Date.now(),
          matchedLabel: 'Matched recently',
          unread: true,
          myContactShared: false,
          theirContactShared: false,
          hasPublicUsername: false,
        };
        setMatches((prev) => [matchedProfile, ...prev.filter((match) => match.id !== data.match_id)]);
        setCelebrationMatch(matchedProfile);
        loadMatches().catch(handleAuthError);
      }
    } catch (err) {
      // Revert optimistic like on failure
      setCandidates((prev) =>
        prev.map((c) => (c.id === candidate.id ? { ...c, liked: false } : c))
      );
      handleAuthError(err);
    }
  }, [api, loadMatches, handleAuthError]);

  const handleRefreshDiscover = useCallback(async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    try {
      await loadCandidates();
      showToast('Fresh campus peers loaded', 'auto_awesome');
    } catch (err) {
      handleAuthError(err);
    } finally {
      setIsRefreshing(false);
    }
  }, [loadCandidates, isRefreshing, showToast, handleAuthError]);

  const handleOpenMatchDetail = useCallback(async (matchId) => {
    setMatches((prev) =>
      prev.map((m) => (m.id === matchId ? { ...m, unread: false } : m))
    );
    setSelectedMatchId(matchId);
    setRoute('match_detail');
    try {
      const profileData = await api.matches.getMatchProfile(matchId);
      setMatches((prev) => prev.map((m) => m.id === matchId ? {
        ...m,
        gender: profileData.gender,
        realName: profileData.real_name,
        department: profileData.department,
        myContactShared: profileData.i_shared_contact,
        telegramUsername: profileData.telegram_username || '',
        hasPublicUsername: Boolean(profileData.telegram_username) || !profileData.contact_unavailable,
      } : m));
    } catch (err) {
      handleAuthError(err);
    }
  }, [api, handleAuthError]);

  const handleShareContact = useCallback(async (matchId) => {
    try {
      const match = matches.find((item) => item.id === matchId);
      const result = await api.matches.shareContact(matchId);
      let contactProfile = {};
      if (result.they_shared_contact) {
        contactProfile = await api.matches.getMatchProfile(matchId);
      }
      setMatches((prev) => prev.map((item) => item.id === matchId ? {
        ...item,
        myContactShared: true,
        theirContactShared: result.they_shared_contact,
        telegramUsername: contactProfile.telegram_username || '',
        hasPublicUsername: !contactProfile.contact_unavailable,
        realName: contactProfile.real_name || item.realName,
        department: contactProfile.department || item.department,
      } : item));
      showToast(
        result.they_shared_contact
          ? `Contact unlocked with ${match?.nickname || 'your match'}!`
          : `Shared! Waiting for ${match?.nickname || 'your match'}`,
        result.they_shared_contact ? 'lock_open' : 'schedule',
      );
    } catch (err) {
      handleAuthError(err);
    }
  }, [api, matches, handleAuthError, showToast]);

  const handleRemoveMatch = useCallback(async (matchId, action, reason) => {
    const match = matches.find((item) => item.id === matchId);
    if (!match) return;
    try {
      if (action === 'unmatch') {
        await api.safety.unmatch(matchId);
      } else if (action === 'block') {
        await api.safety.blockUser(match.otherUserId);
      } else if (action === 'report') {
        await api.safety.reportUser(match.otherUserId, reason);
      }
    } catch (err) {
      handleAuthError(err);
      return;
    }
    setMatches((prev) => prev.filter((m) => m.id !== matchId));
    setSelectedMatchId(null);
    setRoute('main');
    setActiveTab('matches');
    const messages = {
      unmatch: ['Match removed', 'heart_broken'],
      block: ['User blocked', 'block'],
      report: ['Report sent safely', 'verified_user'],
    };
    const [message, icon] = messages[action];
    showToast(message, icon);
  }, [api, matches, handleAuthError, showToast]);

  // System states take precedence if active
  if (isOffline || route === 'offline') {
    return (
      <div className="w-full max-w-[390px] mx-auto min-h-screen bg-surface">
        <OfflineState
          onRetry={() => {
            const currentlyOnline =
              typeof navigator === 'undefined' ? true : navigator.onLine;
            setIsOffline(!currentlyOnline);
            if (currentlyOnline && route === 'offline') {
              if (!token) {
                setRoute('splash');
              } else {
                setRoute('main');
                Promise.allSettled([loadCandidates(), loadMatches()]).then((results) => {
                  const failure = results.find((result) => result.status === 'rejected');
                  if (failure) handleAuthError(failure.reason);
                });
              }
            }
          }}
        />
      </div>
    );
  }

  if (route === 'not_in_telegram') {
    return (
      <div className="w-full max-w-[390px] mx-auto min-h-screen bg-surface">
        <OpenInTelegramState />
      </div>
    );
  }

  if (route === 'expired') {
    return (
      <div className="w-full max-w-[390px] mx-auto min-h-screen bg-surface">
        <SessionExpiredState onReconnect={handleTelegramLogin} />
      </div>
    );
  }

  if (route === 'disabled') {
    return (
      <div className="w-full max-w-[390px] mx-auto min-h-screen bg-surface">
        <AccountDisabledState />
      </div>
    );
  }

  if (route === 'splash') {
    const hasTelegramInitData = typeof window !== 'undefined'
      && Boolean(window.Telegram?.WebApp?.initData);
    return (
      <div className="w-full max-w-[390px] mx-auto min-h-screen bg-surface">
        <SplashScreen
          onLogin={handleTelegramLogin}
          onDevelopmentLogin={handleDevelopmentLogin}
          developmentLoginAvailable={import.meta.env.DEV && !hasTelegramInitData}
        />
      </div>
    );
  }

  if (route === 'onboarding') {
    return (
      <OnboardingWizard
        initialProfile={profile || {
          nickname: '',
          gender: '',
          realName: '',
          department: '',
          classYear: '',
          emoji: '✨',
          telegramUsername: '',
          hasPublicUsername: false,
        }}
        onComplete={async (updatedProfile) => {
          let saved;
          try {
            saved = await api.profile.updateProfile({
              nickname: updatedProfile.nickname,
              gender: updatedProfile.gender,
              real_name: updatedProfile.realName,
              department: updatedProfile.department,
            });
          } catch (err) {
            handleAuthError(err);
            throw err;
          }
          const nextProfile = toProfile(saved, updatedProfile);
          setProfile(nextProfile);
          updateUser(saved);
          setRoute('main');
          setActiveTab('discover');
          const results = await Promise.allSettled([loadCandidates(), loadMatches()]);
          const failure = results.find((result) => result.status === 'rejected');
          if (failure) handleAuthError(failure.reason);
        }}
      />
    );
  }

  if (route === 'match_detail' && selectedMatch) {
    return (
      <div className="w-full max-w-[390px] mx-auto min-h-screen bg-surface relative">
        <Toast toast={toast} />
        <MatchDetailScreen
          match={selectedMatch}
          onBack={() => {
            setSelectedMatchId(null);
            setRoute('main');
            setActiveTab('matches');
          }}
          onShareContact={handleShareContact}
          onUnmatch={(id) => handleRemoveMatch(id, 'unmatch')}
          onBlock={(id) => handleRemoveMatch(id, 'block')}
          onReport={(id, reason) => handleRemoveMatch(id, 'report', reason)}
          onShowToast={showToast}
        />
      </div>
    );
  }

  if (route === 'edit_details') {
    return (
      <div className="w-full max-w-[390px] mx-auto min-h-screen bg-surface relative">
        <Toast toast={toast} />
        <EditDetailsScreen
          profile={profile}
          focusField={editFocusField}
          onSave={async (updated) => {
            let saved;
            try {
              saved = await api.profile.updateProfile({
                nickname: updated.nickname,
                real_name: updated.realName,
                department: updated.department,
              });
            } catch (err) {
              handleAuthError(err);
              throw err;
            }
            const nextProfile = toProfile(saved, updated);
            setProfile(nextProfile);
            updateUser(saved);
            setEditFocusField(null);
            setRoute('main');
            setActiveTab('profile');
            showToast('Profile updated');
          }}
          onCancel={() => {
            setEditFocusField(null);
            setRoute('main');
            setActiveTab('profile');
          }}
        />
      </div>
    );
  }

  // Main 3-Tab Shell (Discover, Matches, Profile)
  return (
    <div className="w-full max-w-[390px] mx-auto min-h-screen bg-surface flex flex-col relative">
      <Toast toast={toast} />

      {/* Top 56px Telegram Header Reservation */}
      <header className="fixed top-0 inset-x-0 z-40 h-14 bg-surface/80 backdrop-blur-xl pt-safe pointer-events-none max-w-[390px] mx-auto">
        <div className="h-14 w-full" />
      </header>

      <main className="flex flex-col flex-1 w-full pt-14 pb-[88px] px-margin bg-surface min-h-screen">
        {activeTab === 'discover' && (
          <DiscoverScreen
            candidates={candidates}
            isRefreshing={isRefreshing}
            onLikeCandidate={handleLikeCandidate}
            onRefresh={handleRefreshDiscover}
          />
        )}

        {activeTab === 'matches' && (
          <MatchesScreen
            matches={matches}
            onSelectMatch={handleOpenMatchDetail}
            onGoToDiscover={() => setActiveTab('discover')}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileScreen
            profile={profile}
            onEditDetails={(field = null) => {
              setEditFocusField(field);
              setRoute('edit_details');
            }}
            onChangeEmoji={(emoji) => setProfile((prev) => ({ ...prev, emoji }))}
            onShowToast={showToast}
          />
        )}
      </main>

      <TabBar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setRoute('main');
        }}
        hasMatchNotification={hasMatchNotification}
      />

      {/* Match Celebration Fullscreen Overlay */}
      <MatchCelebration
        match={celebrationMatch}
        userNickname={profile?.nickname}
        onSeeProfile={(matchId) => {
          setCelebrationMatch(null);
          handleOpenMatchDetail(matchId);
        }}
        onKeepBrowsing={() => setCelebrationMatch(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <SessionProvider>
      <TelegramProvider>
        <ToastProvider>
          <AppShell />
        </ToastProvider>
      </TelegramProvider>
    </SessionProvider>
  );
}
