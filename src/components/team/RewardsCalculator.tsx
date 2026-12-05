import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { CheckCircle2, Plus, Trash2, XCircle, List, Network } from 'lucide-react';
import { BV_PER_PV, PATH_TO_BRONZE, calcRewards } from '@/lib/amwayRewards';

type Leg = { id: string; name: string; pv: number; isNew?: boolean };
let legSeq = 0;
const newId = () => `leg-${Date.now().toString(36)}-${++legSeq}`;
const AUTO = /^(Гілка|Новачок) \d+$/;
/** Renumber default-named legs sequentially; custom names stay untouched. */
const renumber = (legs: Leg[]): Leg[] => { let n = 0; return legs.map((l) => { if (!AUTO.test(l.name)) return l; n += 1; return { ...l, name: `${l.name.split(' ')[0]} ${n}` }; }); };
const money = (n: number) => n.toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₴';
type SNode = { name: string; pv: number; kids: SNode[] };
/** Sample downline for a leg: the partner keeps ~100 PV, the rest flows into lower levels. */
const buildLeg = (name: string, total: number, depth = 3): SNode => {
  if (depth <= 1 || total <= 150) return { name, pv: total, kids: [] };
  const own = 100; const rest = total - own; const n = rest >= 400 ? 2 : 1;
  const part = Math.floor(rest / n);
  return { name, pv: own, kids: Array.from({ length: n }, (_, k) => buildLeg(`${name}.${k + 1}`, k === n - 1 ? rest - part * (n - 1) : part, depth - 1)) };
};
const split = (total: number, n: number) => Array.from({ length: n }, (_, k) => Math.floor(total / n) + (k < total % n ? 1 : 0));
const PRESETS: { label: string; ppv: number; legs: number[]; hint: string; newLegs?: boolean; path?: boolean; deep?: boolean }[] = [
  { label: '3%', ppv: 200, legs: [], hint: '200 PV особистих покупок і клієнтів — перший бонус 3%.' },
  { label: '6%', ppv: 100, legs: [250, 250], hint: '600 групових PV: ви + 2 партнери. Відкриває «Життя команди».' },
  { label: '9%', ppv: 100, legs: split(1100, 5), deep: true, hint: '1 200 групових PV: 5 ліній з нижніми рівнями — лідерський старт.' },
  { label: '12%', ppv: 100, legs: split(2300, 5), deep: true, hint: '2 400 групових PV: 5 ліній з нижніми рівнями — стабільна команда.' },
  { label: '15%', ppv: 100, legs: [1000, 1000, 1000, 900], hint: '4 000 групових PV — передбронзовий рубіж.' },
  { label: '18%', ppv: 100, legs: split(6900, 8), deep: true, hint: '7 000 групових PV: 8 ліній з нижніми рівнями — високий лідерський рівень.' },
  { label: '21%', ppv: 300, legs: split(9700, 12), deep: true, hint: '10 000 групових PV: 12 ліній з нижніми рівнями — максимальний відсоток шкали (Q-місяць).' },
];
const SPECIAL: typeof PRESETS = [
  { label: '🥉 Бронзовий старт (Foundation)', ppv: 100, legs: [300, 300, 300, 300], hint: 'Умова: 9%+, 100 особистих PV і 3 гілки по 3%+. Надбавка +30% до бонусу за обсяг.' },
  { label: '🏆 Бронзовий білдер (Builder)', ppv: 100, legs: [700, 700, 700, 1900], hint: 'Умова: 15%+, 100 особистих PV і 3 гілки по 6%+. Надбавка +40% (разом із Foundation +70%).' },
  { label: '⚡ Швидкий старт (Шлях до Бронзи+)', ppv: 100, legs: [100, 100, 100, 100], newLegs: true, path: true, hint: 'Умова: рівень 0–12%, 100 особистих PV і 3–6 нових новачків по 100 PV за місяць. Премія 2 300–5 150 ₴.' },
];

export default function RewardsCalculator() {
  const [ppv, setPpv] = useState(100);
  const [cpv, setCpv] = useState(0);
  const [rate, setRate] = useState(() => Number(localStorage.getItem('amway_bv_rate')) || BV_PER_PV);
  const [pathEligible, setPathEligible] = useState(false);
  const [hint, setHint] = useState('');
  const [deep, setDeep] = useState(false);
  const [view, setView] = useState<'tree' | 'list'>('tree');
  const [legs, setLegs] = useState<Leg[]>(PRESETS[4].legs.map((pv, k) => ({ id: newId(), name: `Гілка ${k + 1}`, pv })));
  useEffect(() => { localStorage.setItem('amway_bv_rate', String(rate)); }, [rate]);
  const r = calcRewards({ personalPv: ppv, customerPv: cpv, legs, pathEligible, bvRate: rate });
  const apply = (p: (typeof PRESETS)[number]) => { setPpv(p.ppv); setCpv(0); setPathEligible(!!p.path); setHint(p.hint); setDeep(!!p.deep); setLegs(p.legs.map((pv, k) => ({ id: newId(), name: p.newLegs ? `Новачок ${k + 1}` : `Гілка ${k + 1}`, pv, isNew: !!p.newLegs }))); };
  const upd = (id: string, p: Partial<Leg>) => setLegs((l) => l.map((x) => (x.id === id ? { ...x, ...p } : x)));
  const num = (v: string) => Math.max(0, Number(v) || 0);
  const Status = ({ ok, text }: { ok: boolean; text: string }) => (
    <p className="flex items-center gap-2 text-sm">{ok ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <XCircle className="h-4 w-4 text-muted-foreground" />}{text}</p>
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
        <h3 className="font-semibold">Тренажер цілей</h3>
        <Badge variant="outline">Навчальний сценарій</Badge>
      </div>
      <Card className="p-3 space-y-2">
        <p className="text-sm font-medium">Приклади рівнів</p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => <Button key={p.label} size="sm" variant="outline" className="min-h-10 min-w-12" onClick={() => apply(p)}>{p.label}</Button>)}
        </div>
        <p className="text-sm font-medium pt-1">Бронза та швидкий старт</p>
        <div className="flex flex-wrap gap-2">
          {SPECIAL.map((p) => <Button key={p.label} size="sm" variant="secondary" className="min-h-10" onClick={() => apply(p)}>{p.label}</Button>)}
        </div>
        {hint && <p className="text-sm text-muted-foreground rounded-lg bg-muted/50 p-2">{hint}</p>}
      </Card>

      {deep && legs.length > 0 && (() => {
        const tree = legs.map((l) => buildLeg(l.name, l.pv));
        const flat: { n: SNode; d: number }[] = []; const walk = (n: SNode, d: number) => { flat.push({ n, d }); n.kids.forEach((k) => walk(k, d + 1)); }; tree.forEach((t) => walk(t, 1));
        const Node = ({ n }: { n: SNode }) => (
          <li className="mt-1"><div className="inline-flex gap-2 rounded-lg border border-border bg-card px-2 py-1 text-sm"><b>{n.name}</b><span className="text-muted-foreground">{n.pv} PV</span></div>
            {n.kids.length > 0 && <ul className="ml-4 border-l border-border pl-3">{n.kids.map((k) => <Node key={k.name} n={k} />)}</ul>}</li>);
        return (
          <Card className="p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-medium">Структура прикладу · {legs.length} ліній · {flat.length} партнерів</p>
              <div className="flex gap-1">
                <Button size="sm" variant={view === 'tree' ? 'default' : 'outline'} className="min-h-10" onClick={() => setView('tree')}><Network className="h-4 w-4 mr-1" />Гілками</Button>
                <Button size="sm" variant={view === 'list' ? 'default' : 'outline'} className="min-h-10" onClick={() => setView('list')}><List className="h-4 w-4 mr-1" />Списком</Button>
              </div>
            </div>
            <div className="max-h-96 overflow-auto">
              {view === 'tree'
                ? <ul><li><div className="inline-flex gap-2 rounded-lg bg-primary px-2 py-1 text-sm text-primary-foreground"><b>Я</b>{ppv} PV</div><ul className="ml-4 border-l border-border pl-3">{tree.map((t) => <Node key={t.name} n={t} />)}</ul></li></ul>
                : <table className="w-full text-sm"><thead><tr className="text-left text-muted-foreground border-b border-border"><th className="py-1">Партнер</th><th>Рівень</th><th className="text-right">Особисті PV</th></tr></thead>
                    <tbody>{flat.map(({ n, d }) => <tr key={n.name} className="border-b border-border"><td className="py-1" style={{ paddingLeft: (d - 1) * 12 }}>{n.name}</td><td>{d}</td><td className="text-right">{n.pv}</td></tr>)}</tbody></table>}
            </div>
          </Card>
        );
      })()}

      <Card className="p-4 grid gap-3 sm:grid-cols-3">
        <label className="text-sm">PV за особисті покупки<Input className="h-11 mt-1" type="number" min={0} value={ppv} onChange={(e) => setPpv(num(e.target.value))} /></label>
        <label className="text-sm">PV від зареєстрованих клієнтів<Input className="h-11 mt-1" type="number" min={0} value={cpv} onChange={(e) => setCpv(num(e.target.value))} /></label>
        <label className="text-sm">Курс: BV ₴ за 1 PV<Input className="h-11 mt-1" type="number" min={0} step="0.0001" value={rate} onChange={(e) => setRate(num(e.target.value))} /></label>
        <div className="sm:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          <div><p className="text-muted-foreground">Групові PV</p><p className="font-bold">{r.groupPv.toLocaleString('uk-UA')}</p></div>
          <div><p className="text-muted-foreground">Групові BV</p><p className="font-bold">{money(r.groupBv)}</p></div>
          <div><p className="text-muted-foreground">Рівень кваліфікації</p><p className="font-bold text-primary">{r.pct}%</p></div>
          <div><p className="text-muted-foreground">Q-місяць</p><p className="font-bold">{r.qMonth ? 'Так' : 'Ні'}</p></div>
        </div>
      </Card>

      <Card className="p-3">
        <p className="font-medium mb-2">НПА першої лінії</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead><tr className="text-left text-muted-foreground border-b border-border">
              <th className="py-2">Гілка</th><th>Групові PV</th><th>%</th><th className="text-right">Групові BV</th><th className="text-right">Відсоткова різниця</th><th>Новий</th><th />
            </tr></thead>
            <tbody>
              {r.legs.map((l, k) => { const id = legs[k]?.id ?? String(k); return (
                <tr key={id} className="border-b border-border">
                  <td className="py-1"><Input className="h-10 w-36" value={l.name} onChange={(e) => upd(id, { name: e.target.value })} aria-label="Назва гілки" /></td>
                  <td><Input className="h-10 w-24" type="number" min={0} value={l.pv} onChange={(e) => upd(id, { pv: num(e.target.value) })} aria-label="Групові PV" /></td>
                  <td>{l.pct}%</td>
                  <td className="text-right">{money(l.bv)}</td>
                  <td className="text-right">{money(l.diff)}</td>
                  <td><Checkbox checked={!!l.isNew} onCheckedChange={(v) => upd(id, { isNew: !!v })} aria-label="Новий НПА" /></td>
                  <td><Button size="icon" variant="ghost" className="h-10 w-10" onClick={() => setLegs((x) => renumber(x.filter((y) => y.id !== id)))} aria-label="Видалити"><Trash2 className="h-4 w-4 text-destructive" /></Button></td>
                </tr>
              ); })}
            </tbody>
          </table>
        </div>
        <Button className="mt-2" size="sm" onClick={() => setLegs((x) => renumber([...x, { id: newId(), name: `Гілка ${x.length + 1}`, pv: 0 }]))}><Plus className="h-4 w-4 mr-1" />Додати ще одну гілку</Button>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        <Card className="p-4 space-y-2">
          <p className="font-medium">Винагорода «Шлях до Бронзи+»</p>
          <label className="flex items-center gap-2 text-sm"><Checkbox checked={pathEligible} onCheckedChange={(v) => setPathEligible(!!v)} />У період програми я був на рівні 0–12%</label>
          <Status ok={ppv >= 100} text="100 PPV" />
          <Status ok={r.newQ >= 3} text={`Нових НПА з 100 GPV: ${r.newQ} (потрібно 3–6)`} />
          <div className="flex flex-wrap gap-1">{Object.entries(PATH_TO_BRONZE).map(([n, s]) => <Badge key={n} variant={r.newQ === Number(n) ? 'default' : 'outline'}>{n}: {money(s)}</Badge>)}</div>
          <p className="text-sm font-semibold">{r.path ? money(r.path) : 'Винагорода недоступна'}</p>
        </Card>
        <Card className="p-4 space-y-2">
          <p className="font-medium">Винагороди для Бронзових НПА+</p>
          <p className="text-sm">Винагорода за досягнення: <b>{money(r.performance)}</b></p>
          <Status ok={r.foundation} text="Бронзовий Старт (+30%): ≥9%, 100 PPV, 3 гілки ≥3%" />
          <p className="text-sm pl-6">{r.foundation ? money(r.foundationSum) : 'Недоступна'}</p>
          <Status ok={r.builder} text="Бронзова винагорода (+40%): ≥15%, 100 PPV, 3 гілки ≥6%" />
          <p className="text-sm pl-6">{r.builder ? money(r.builderSum) : 'Недоступна'}</p>
        </Card>
      </div>

      <Card className="p-4 bg-primary text-primary-foreground flex flex-wrap gap-4 justify-between items-center">
        <p className="font-bold text-lg">СУКУПНИЙ ДОХІД</p>
        <div><p className="text-xs opacity-80">Місячна сума</p><p className="text-xl font-bold">{money(r.monthly)}</p></div>
        <div><p className="text-xs opacity-80">Річна сума</p><p className="text-xl font-bold">{money(r.yearly)}</p></div>
      </Card>
      <p className="text-xs text-muted-foreground">Розрахунок орієнтовний за правилами маркетинг-плану та Core Plus. Остаточні суми визначає компанія.</p>
    </div>
  );
}
