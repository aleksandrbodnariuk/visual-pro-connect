export const CURRENT_LEVELS = [
  ['0', 'Новачок'], ['3', '3%'], ['6', '6%'], ['9', '9%'], ['12', '12%'],
  ['15', '15%'], ['18', '18%'], ['21', '21%'], ['silver', 'Срібний'],
  ['platinum', 'Платиновий'], ['emerald', 'Смарагдовий'], ['diamond', 'Діамантовий'],
] as const;
export const TARGET_LEVELS = [
  ...CURRENT_LEVELS.filter(([value]) => value !== '0'),
  ['bronze_start', 'Бронзовий старт'], ['bronze_builder', 'Бронзовий білдер'], ['fast_start', 'Швидкий старт'],
] as const;
export const FOCUS_STATUSES = [['key', 'Ключовий партнер'], ['starter', 'Новачок на старті'], ['client', 'Клієнт / споживач'], ['paused', 'Пауза']] as const;
export interface GoalAction { text: string; done: boolean }
export interface TeamPlanning {
  current_level?: string | null; target_level?: string | null; focus_status?: string;
  target_note?: string; target_date?: string | null; goal_actions?: GoalAction[];
  status?: string;
}
export const levelLabel = (value?: string | null) => CURRENT_LEVELS.find(([key]) => key === value)?.[1] ?? 'Не підтверджено';
export const targetLabel = (value?: string | null) => TARGET_LEVELS.find(([key]) => key === value)?.[1] ?? 'Ціль не обрана';
export const focusLabel = (row: TeamPlanning) => row.status === 'inactive' ? 'Неактивний' : FOCUS_STATUSES.find(([key]) => key === row.focus_status)?.[1] ?? 'Новачок на старті';
export const isActivePartner = (row: TeamPlanning) => row.status !== 'inactive' && row.focus_status !== 'paused';
export function goalProgress(actions: GoalAction[] = []) {
  return actions.length ? Math.round(actions.filter((action) => action.done).length / actions.length * 100) : 0;
}
export const levelRank = (value?: string | null) => CURRENT_LEVELS.findIndex(([key]) => key === value);
export const canEditAlbumsAtLevel = (value?: string | null) => levelRank(value) >= levelRank('6');