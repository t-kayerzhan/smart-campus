
export function hhmmToMinutes(hhmm: string): number {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(hhmm)) {
    return NaN;
  }

  const [hours, minutes] = hhmm.split(':').map(Number);
  return hours * 60 + minutes;
}


export function minutesToHHMM(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function clampMinutes(min: number): number {
  if (min < 0) return 0;
  if (min > 1440) return 1440;
  return min;
}
