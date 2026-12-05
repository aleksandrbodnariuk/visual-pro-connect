import { describe, expect, it } from 'vitest';
import { canEditAlbumsAtLevel, goalProgress, isActivePartner, levelLabel, targetLabel } from './teamPlanning';
describe('team planning', () => {
  it('does not infer a level from missing data', () => expect(levelLabel(null)).toBe('Не підтверджено'));
  it('keeps bronze targets separate from percentage levels', () => {
    expect(targetLabel('9')).toBe('9%'); expect(targetLabel('bronze_start')).toBe('Бронзовий старт');
  });
  it('uses explicit status rather than PV to count activity', () => {
    expect(isActivePartner({ status: 'partner', focus_status: 'key' })).toBe(true);
    expect(isActivePartner({ status: 'inactive', focus_status: 'key' })).toBe(false);
    expect(isActivePartner({ status: 'partner', focus_status: 'paused' })).toBe(false);
  });
  it('counts only completed actions as progress', () => {
    expect(goalProgress([{ text: 'Зустріч', done: true }, { text: 'Навчання', done: false }])).toBe(50);
    expect(goalProgress([])).toBe(0);
  });
  it('retains the 6 percent album threshold', () => {
    expect(canEditAlbumsAtLevel('3')).toBe(false); expect(canEditAlbumsAtLevel('6')).toBe(true);
    expect(canEditAlbumsAtLevel(null)).toBe(false); expect(canEditAlbumsAtLevel('platinum')).toBe(true);
  });
});