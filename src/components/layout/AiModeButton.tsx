import { Wifi, WifiOff } from 'lucide-react';
import { useApp } from '../../state/AppContext';
import { Button } from '../ui/Button';

/** Switches the AI mentor between the offline handbook and live Gemini. */
export function useAiMode() {
  const { isOffline, setIsOffline, notify } = useApp();
  return (offline: boolean) => {
    if (offline === isOffline) return;
    setIsOffline(offline);
    notify(
      offline
        ? { icon: WifiOff, tone: 'green', title: 'Offline AI is on', message: 'Free, unlimited, and works without internet.' }
        : { icon: Wifi, tone: 'blue', title: 'Live AI is on', message: 'Uses Gemini when an API key is set. Without a key, answers still come from the campus handbook.' },
    );
  };
}

export function AiModeButton() {
  const { isOffline } = useApp();
  const setMode = useAiMode();
  return (
    <Button variant="outline" size="sm" icon={isOffline ? WifiOff : Wifi} className="!h-10" title="Switch AI engine" onClick={() => setMode(!isOffline)}>
      {isOffline ? 'Offline AI' : 'Live AI'}
    </Button>
  );
}
