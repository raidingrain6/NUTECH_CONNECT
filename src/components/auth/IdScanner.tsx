import { Camera, CameraOff, CircleCheck, ImageUp, LoaderCircle, TriangleAlert } from 'lucide-react';
import { useRef } from 'react';
import type { UserProfile } from '../../types';
import { Button } from '../ui/Button';
import { Dialog } from '../ui/Dialog';
import { useIdScanner } from './useIdScanner';

const STATUS = {
  requesting: { icon: LoaderCircle, text: 'Asking for camera permission', colour: 'text-subtle' },
  ready: { icon: CircleCheck, text: 'Camera ready', colour: 'text-primary' },
  reading: { icon: LoaderCircle, text: 'Reading your card', colour: 'text-subtle' },
  'no-camera': { icon: CameraOff, text: 'We cannot open the camera. Allow access in your browser, or upload a photo.', colour: 'text-rumour' },
  unreadable: { icon: TriangleAlert, text: 'We could not read that card. Use a clear photo with the name and ID visible.', colour: 'text-rumour' },
};

const CORNERS = [
  'left-5 top-5 border-l-4 border-t-4',
  'right-5 top-5 border-r-4 border-t-4',
  'bottom-5 left-5 border-b-4 border-l-4',
  'bottom-5 right-5 border-b-4 border-r-4',
];

export function IdScanner({ onClose, onProfile }: { onClose: () => void; onProfile: (profile: UserProfile) => void }) {
  const { video, status, hasCamera, capture, read } = useIdScanner(onProfile);
  const file = useRef<HTMLInputElement>(null);
  const { icon: Icon, text, colour } = STATUS[status];
  const busy = status === 'reading' || status === 'requesting';

  return (
    <Dialog title="Scan your student ID" subtitle="Hold the card inside the frame. We read only the printed name and ID." onClose={onClose}>
      <div className="relative aspect-[464/300] overflow-hidden rounded-2xl bg-[#1B2B25]">
        <video ref={video} autoPlay playsInline muted className="h-full w-full object-cover" />
        {CORNERS.map((corner) => <span key={corner} aria-hidden className={`absolute h-9 w-9 border-brand-gold ${corner}`} />)}
      </div>
      <p role="status" className={`flex items-start gap-2 font-semibold ${colour}`}>
        <Icon size={18} aria-hidden className={`mt-0.5 shrink-0 ${busy ? 'animate-spin' : ''}`} />
        {text}
      </p>
      <div className="flex gap-2.5">
        <Button icon={Camera} className="flex-1" disabled={busy || !hasCamera} onClick={capture}>Scan card</Button>
        <Button icon={ImageUp} variant="outline" className="flex-1" disabled={status === 'reading'} onClick={() => file.current?.click()}>Upload a photo</Button>
      </div>
      <input
        ref={file} type="file" accept="image/*" hidden
        onChange={(event) => {
          const image = event.target.files?.[0];
          event.target.value = '';
          if (image) void read(image);
        }}
      />
    </Dialog>
  );
}
