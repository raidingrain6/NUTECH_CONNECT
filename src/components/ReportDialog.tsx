import { Lock, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../state/AppContext';
import { Button } from './ui/Button';
import { Dialog } from './ui/Dialog';
import { TextArea } from './ui/Field';

export function ReportDialog() {
  const { closeDialog, setReports, notify } = useApp();
  const [text, setText] = useState('');

  return (
    <Dialog title="Report a problem anonymously" subtitle="Your name is never attached to this report." onClose={closeDialog}>
      <form
        className="flex flex-col gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          setReports((reports) => [text.trim(), ...reports]);
          notify({ icon: ShieldCheck, tone: 'green', title: 'Report saved', message: 'Your anonymous report has been saved on this device.' });
          closeDialog();
        }}
      >
        <TextArea label="What happened, and where?" placeholder="Describe the issue, location or concern" value={text} onChange={(e) => setText(e.target.value)} />
        <p className="flex items-center gap-2.5 rounded-xl bg-primary-soft px-3.5 py-3 text-primary-on-soft">
          <Lock size={18} aria-hidden className="shrink-0" /> Private. Only the text you write here is saved.
        </p>
        <div className="flex gap-2.5">
          <Button variant="outline" className="flex-1" onClick={closeDialog}>Cancel</Button>
          <Button type="submit" className="flex-1" disabled={!text.trim()}>Send report</Button>
        </div>
      </form>
    </Dialog>
  );
}
