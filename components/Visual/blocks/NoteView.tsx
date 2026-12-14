'use client';

import RichText from '../RichText';
import { Callout, type CalloutTone } from '@/components/ui';
import type { NoteBlock } from '@/lib/visualSpec';

const NOTE_TONE = { info: 'info', warn: 'warn', success: 'success' } as const satisfies Record<NoteBlock['tone'], CalloutTone>;

// A free-standing canvas note is never a verdict on the student's answer, so the "success" tone must not say
// "Sudah benar:" (the Callout default). Other tones keep their default label.
const NOTE_TITLE = { info: undefined, warn: undefined, success: 'Intinya:' } as const satisfies Record<NoteBlock['tone'], string | undefined>;

export function NoteView({ block }: { block: NoteBlock }) {
  return (
    <Callout tone={NOTE_TONE[block.tone]} title={NOTE_TITLE[block.tone]} className="max-w-[60ch] text-[18px] leading-[1.65]">
      <RichText text={block.text} />
    </Callout>
  );
}
