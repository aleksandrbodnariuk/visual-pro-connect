import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2 } from 'lucide-react';
import { CURRENT_LEVELS, TARGET_LEVELS, FOCUS_STATUSES, type TeamPlanning } from '@/lib/teamPlanning';

export function TeamPlanningFields({ value, onChange, canConfirmLevel = false }: {
  value: TeamPlanning; onChange: (patch: Partial<TeamPlanning>) => void; canConfirmLevel?: boolean;
}) {
  const [action, setAction] = useState('');
  const actions = value.goal_actions ?? [];
  const add = () => {
    if (!action.trim() || actions.length >= 20) return;
    onChange({ goal_actions: [...actions, { text: action.trim(), done: false }] }); setAction('');
  };
  return <div className="space-y-3">
    <div className="grid gap-3 sm:grid-cols-2">
      {canConfirmLevel && <label className="min-w-0 space-y-1 text-sm">Підтверджений рівень
        <Select value={value.current_level || 'unset'} onValueChange={(v) => onChange({ current_level: v === 'unset' ? null : v })}>
          <SelectTrigger className="min-h-11" aria-label="Підтверджений рівень"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="unset">Не підтверджено</SelectItem>{CURRENT_LEVELS.map(([v, label]) => <SelectItem key={v} value={v}>{label}</SelectItem>)}</SelectContent>
        </Select>
      </label>}
      <label className="min-w-0 space-y-1 text-sm">Ціль періоду
        <Select value={value.target_level || 'unset'} onValueChange={(v) => onChange({ target_level: v === 'unset' ? null : v })}>
          <SelectTrigger className="min-h-11" aria-label="Ціль періоду"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="unset">Ціль не обрана</SelectItem>{TARGET_LEVELS.map(([v, label]) => <SelectItem key={v} value={v}>{label}</SelectItem>)}</SelectContent>
        </Select>
      </label>
      <label className="min-w-0 space-y-1 text-sm">Фокус
        <Select value={value.focus_status || 'starter'} onValueChange={(v) => onChange({ focus_status: v })}>
          <SelectTrigger className="min-h-11" aria-label="Фокус"><SelectValue /></SelectTrigger>
          <SelectContent>{FOCUS_STATUSES.map(([v, label]) => <SelectItem key={v} value={v}>{label}</SelectItem>)}</SelectContent>
        </Select>
      </label>
      <label className="min-w-0 space-y-1 text-sm">Термін досягнення<Input className="min-h-11 w-full min-w-0" aria-label="Термін досягнення" type="date" value={value.target_date || ''} onChange={(e) => onChange({ target_date: e.target.value || null })} /></label>
    </div>
    <label className="block space-y-1 text-sm">Моя мета<Textarea aria-label="Моя мета" maxLength={1000} value={value.target_note || ''} onChange={(e) => onChange({ target_note: e.target.value })} /></label>
    <div className="space-y-2">
      <p className="text-sm font-medium">План дій</p>
      {actions.map((item, index) => <div key={index} className="flex min-h-11 items-center gap-2">
        <Checkbox aria-label={`Виконано: ${item.text}`} checked={item.done} onCheckedChange={(done) => onChange({ goal_actions: actions.map((a, i) => i === index ? { ...a, done: done === true } : a) })} />
        <span className={`min-w-0 flex-1 break-words text-sm ${item.done ? 'line-through text-muted-foreground' : ''}`}>{item.text}</span>
        <Button size="icon" variant="ghost" className="h-11 w-11 shrink-0" aria-label={`Видалити дію: ${item.text}`} onClick={() => onChange({ goal_actions: actions.filter((_, i) => i !== index) })}><Trash2 className="h-4 w-4" /></Button>
      </div>)}
      <div className="flex gap-2"><Input aria-label="Нова дія" maxLength={200} disabled={actions.length >= 20} value={action} onChange={(e) => setAction(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }} /><Button size="icon" variant="outline" className="h-11 w-11 shrink-0" disabled={!action.trim() || actions.length >= 20} aria-label="Додати дію" onClick={add}><Plus className="h-4 w-4" /></Button></div>
    </div>
  </div>;
}