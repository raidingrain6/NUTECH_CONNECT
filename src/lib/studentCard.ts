import type { UserProfile } from '../types';

export function normalizeStudentId(value: string) {
  const cleaned = value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  const match = cleaned.match(/^F?(\d{5,})$/);
  if (!match) return '';
  return `f${match[1]}`;
}

/** Reads the name and ID from the text of a scanned NUTECH card. */
export function parseScannedIdPayload(rawText: string): UserProfile | null {
  const trimmed = rawText.replace(/\r/g, '\n').trim();
  if (!trimmed) return null;

  const lines = trimmed
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const joined = lines.join('\n');

  if (!/nutech/i.test(joined)) {
    return null;
  }

  const readField = (label: string, stopLabels: RegExp[] = []) => {
    const labelRegex = new RegExp(`^\\s*${label}\\b\\s*[:=\\-]?\\s*(.*)$`, 'i');

    for (let index = 0; index < lines.length; index++) {
      if (!new RegExp(`^\\s*${label}\\b`, 'i').test(lines[index])) continue;

      const sameLineMatch = lines[index].match(labelRegex);
      if (sameLineMatch?.[1]?.trim()) {
        return sameLineMatch[1].trim();
      }

      for (let nextIndex = index + 1; nextIndex < lines.length; nextIndex++) {
        const candidate = lines[nextIndex].trim();
        if (!candidate) continue;
        if (stopLabels.some((stopLabel) => stopLabel.test(candidate))) break;
        return candidate;
      }
    }
    return '';
  };

  const directId = normalizeStudentId(
    readField('id', [/^name$/i, /^father name$/i, /^cnic$/i, /^blood group$/i, /^department$/i, /^date of issue$/i, /^validity$/i]) ||
    (joined.match(/\bF(\d{5,})\b/i)?.[0] ?? '')
  );

  const directName = readField('name', [/^father name$/i, /^cnic$/i, /^blood group$/i, /^department$/i, /^date of issue$/i, /^validity$/i, /^id$/i]);
  const department = readField('department', [/^date of issue$/i, /^validity$/i, /^id$/i]);

  if (!directName || !directId) {
    return null;
  }

  return {
    email: `${directId}@nutech.edu.pk`,
    name: directName,
    isUniversityStudent: true,
    batch: '',
    department: department || 'NUTECH Student',
    rollNumber: directId,
    authType: 'ID_QR'
  };
}

// --- MAIN COMPONENT APP ---
