import { AnimatePresence } from 'framer-motion';
import { useAppStore } from './store/appStore';
import { AppShell } from './components/layout/AppShell';
import { TopNav } from './components/layout/TopNav';
import { BottomNav } from './components/layout/BottomNav';
import { Toast } from './components/ui/Toast';
import { StoreModeSheet } from './components/store-mode/StoreModeSheet';
import { Welcome } from './screens/Welcome';
import { Profile } from './screens/Profile';
import { AudioTest } from './screens/AudioTest';
import { Questionnaire } from './screens/Questionnaire';
import { Results } from './screens/Results';
import { EmailCapture } from './screens/EmailCapture';
import { Confirmation } from './screens/Confirmation';
import { EduHub } from './screens/EduHub';
import { Onboarding } from './screens/Onboarding';
import { UserProfile } from './screens/UserProfile';

function ScreenRouter() {
  const currentScreen = useAppStore((s) => s.currentScreen);

  const screens: Record<string, any> = {
    welcome: <Welcome />,
    profile: <Profile />,
    audio: <AudioTest />,
    questionnaire: <Questionnaire />,
    results: <Results />,
    email: <EmailCapture />,
    confirmation: <Confirmation />,
    edu: <EduHub />,
    onboarding: <Onboarding />,
    userProfile: <UserProfile />,
  };

  return (
    <AnimatePresence mode="wait">
      <div key={currentScreen} style={{ display: 'flex', flexDirection: 'column', flex: 1, overflowY: 'auto' }}>
        {screens[currentScreen]}
      </div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AppShell>
      <TopNav />
      <ScreenRouter />
      <BottomNav />
      <Toast />
      <StoreModeSheet />
    </AppShell>
  );
}
