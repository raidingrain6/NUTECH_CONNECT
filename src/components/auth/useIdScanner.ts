import { useCallback, useEffect, useRef, useState } from 'react';
import { parseScannedIdPayload } from '../../lib/studentCard';
import type { UserProfile } from '../../types';

export type ScannerStatus = 'requesting' | 'ready' | 'reading' | 'no-camera' | 'unreadable';

/** Opens the camera and reads the name and ID printed on a NUTECH card. */
export function useIdScanner(onProfile: (profile: UserProfile) => void) {
  const video = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<ScannerStatus>('requesting');
  const [hasCamera, setHasCamera] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let stream: MediaStream | undefined;

    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
        if (cancelled) return stream.getTracks().forEach((track) => track.stop());
        if (video.current) {
          video.current.srcObject = stream;
          await video.current.play().catch(() => undefined);
        }
        setHasCamera(true);
        setStatus('ready');
      } catch {
        if (!cancelled) setStatus('no-camera');
      }
    })();

    return () => {
      cancelled = true;
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const read = useCallback(async (source: HTMLCanvasElement | File) => {
    setStatus('reading');
    try {
      // Loaded on demand: the text reader is large and most people log in by email.
      const { default: Tesseract } = await import('tesseract.js');
      const result = await Tesseract.recognize(source, 'eng');
      const profile = parseScannedIdPayload(result.data.text ?? '');
      if (profile) onProfile(profile);
      else setStatus('unreadable');
    } catch {
      setStatus('unreadable');
    }
  }, [onProfile]);

  const capture = useCallback(async () => {
    if (!video.current?.videoWidth) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.current.videoWidth;
    canvas.height = video.current.videoHeight;
    canvas.getContext('2d')?.drawImage(video.current, 0, 0);
    await read(canvas);
  }, [read]);

  return { video, status, hasCamera, capture, read };
}
