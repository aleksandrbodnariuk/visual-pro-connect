import { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, ChevronUp, Minus, Plus, RotateCcw, Shrink, Expand, Maximize2, Network, List, Phone, Trash2, Users } from 'lucide-react';
import { levelLabel, targetLabel, focusLabel, isActivePartner, levelRank, type TeamPlanning } from '@/lib/teamPlanning';

type Row = TeamPlanning & { id: string; sponsor_id: string | null; full_name: string; phone?: string | null };

interface Props { rows: Row[]; canEdit: boolean; onEdit: (row: Row) => void; onDelete: (id: string) => void }

export function TeamStructure({ rows, canEdit, onEdit, onDelete }: Props) {
  const [view, setView] = useState<'tree' | 'list'>(() => (localStorage.getItem('team_view') as any) || 'tree');
  useEffect(() => { localStorage.setItem('team_view', view); }, [view]);

  const kids = useMemo(() => {
    const m = new Map<string, Row[]>();
    rows.forEach((r) => { if (r.sponsor_id) m.set(r.sponsor_id, [...(m.get(r.sponsor_id) || []), r]); });
    return m;
  }, [rows]);
  const stats = useMemo(() => {
    const s = new Map<string, { down: number; depth: number }>();
    const walk = (id: string, d: number): number => {
      const c = kids.get(id) || [];
      const down = c.reduce((a, x) => a + 1 + walk(x.id, d + 1), 0);
      s.set(id, { down, depth: d });
      return down;
    };
    rows.filter((r) => !r.sponsor_id || !rows.some((x) => x.id === r.sponsor_id)).forEach((r) => walk(r.id, 0));
    return s;
  }, [rows, kids]);
  const roots = rows.filter((r) => !r.sponsor_id || !rows.some((x) => x.id === r.sponsor_id));

  if (rows.length === 0) return <p className="text-sm text-muted-foreground py-6 text-center">Партнерів поки немає</p>;

  return (
    <div className="space-y-2">
      <div className="flex gap-1">
        <Button size="sm" variant={view === 'tree' ? 'default' : 'outline'} onClick={() => setView('tree')}><Network className="h-4 w-4 mr-1" />Структура</Button>
        <Button size="sm" variant={view === 'list' ? 'default' : 'outline'} onClick={() => setView('list')}><List className="h-4 w-4 mr-1" />Список</Button>
      </div>
      {view === 'tree'
        ? <TreeView roots={roots} kids={kids} stats={stats} />
        : <ListView rows={rows} stats={stats} canEdit={canEdit} onEdit={onEdit} onDelete={onDelete} />}
    </div>
  );
}

function NodeCard({ r, st }: { r: Row; st?: { down: number } }) {
  const active = isActivePartner(r);
  return (
    <div className="w-52 rounded-md border border-border bg-card text-card-foreground shadow-sm text-left">
      <div className="p-2 space-y-0.5 text-[11px] leading-tight">
        <div className="flex items-center gap-1">
          <span className={`h-2 w-2 rounded-full shrink-0 ${active ? 'bg-primary' : 'bg-muted-foreground'}`} />
          <p className="font-semibold break-words" title={r.full_name}>{r.full_name}</p>
        </div>
        <p className="font-bold pt-1">{levelLabel(r.current_level)}</p>
        <p className="text-primary font-medium break-words">Ціль: {targetLabel(r.target_level)}</p>
        <p className="text-muted-foreground">{focusLabel(r)}</p>
        <p className="flex items-center gap-1"><Users className="h-3 w-3 text-muted-foreground" /><b>{st?.down || 0}</b>
          {r.phone && <a href={`tel:${r.phone}`} className="ml-auto text-primary" aria-label="Подзвонити"><Phone className="h-3 w-3" /></a>}</p>
      </div>
    </div>
  );
}

function TreeView({ roots, kids, stats }: { roots: Row[]; kids: Map<string, Row[]>; stats: Map<string, any> }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set([...stats.entries()].filter(([, s]) => s.depth < 2).map(([id]) => id)));
  const [z, setZ] = useState(1);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const zr = useRef({ z, off }); zr.current = { z, off };

  useEffect(() => {
    const el = box.current; if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const { z, off } = zr.current;
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
      const next = Math.min(2, Math.max(0.2, z * Math.exp(-dy * 0.0015)));
      const rect = el.getBoundingClientRect(); const px = e.clientX - rect.left, py = e.clientY - rect.top; const k = next / z;
      setOff({ x: px - (px - off.x) * k, y: py - (py - off.y) * k }); setZ(next);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);
  const zoomBy = (f: number) => {
    const el = box.current; if (!el) return; const px = el.clientWidth / 2, py = el.clientHeight / 2;
    const next = Math.min(2, Math.max(0.2, z * f)); const k = next / z;
    setOff({ x: px - (px - off.x) * k, y: py - (py - off.y) * k }); setZ(next);
  };
  const toggle = (id: string) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const render = (r: Row): JSX.Element => {
    const c = kids.get(r.id) || []; const isOpen = open.has(r.id);
    return (
      <li key={r.id} className="org-li">
        <div className="inline-flex flex-col items-center">
          <NodeCard r={r} st={stats.get(r.id)} />
          {c.length > 0 && (
            <Button size="sm" variant="secondary" onPointerDown={(e) => e.stopPropagation()} onClick={() => toggle(r.id)} className="mt-1 min-h-11">
              {c.length}{isOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </Button>
          )}
        </div>
        {c.length > 0 && isOpen && <ul>{c.map(render)}</ul>}
      </li>
    );
  };

  return (
    <div className="relative rounded-md border border-border bg-muted/40 overflow-hidden">
      <style>{`
        .org-tree ul{display:flex;justify-content:center;padding-top:16px;position:relative}
        .org-tree li{list-style:none;text-align:center;position:relative;padding:16px 6px 0}
        .org-tree li::before,.org-tree li::after{content:'';position:absolute;top:0;right:50%;width:50%;height:16px;border-top:1px solid hsl(var(--border))}
        .org-tree li::after{right:auto;left:50%;border-left:1px solid hsl(var(--border))}
        .org-tree li:only-child::before,.org-tree li:only-child::after{display:none}
        .org-tree li:only-child{padding-top:0}
        .org-tree li:first-child::before,.org-tree li:last-child::after{border:0 none}
        .org-tree li:last-child::before{border-right:1px solid hsl(var(--border))}
        .org-tree ul ul::before{content:'';position:absolute;top:0;left:50%;height:16px;border-left:1px solid hsl(var(--border))}
        .org-tree>ul{padding-top:0}
      `}</style>
      <div ref={box} className="h-[60vh] min-h-[360px] cursor-grab active:cursor-grabbing touch-none select-none"
        onPointerDown={(e) => { drag.current = { x: e.clientX - off.x, y: e.clientY - off.y }; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); }}
        onPointerMove={(e) => { if (drag.current) setOff({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y }); }}
        onPointerUp={() => { drag.current = null; }}>
        <div className="org-tree inline-block p-6" style={{ transform: `translate(${off.x}px, ${off.y}px) scale(${z})`, transformOrigin: '0 0' }}>
          <ul>{roots.map(render)}</ul>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1 border-t border-border bg-card text-card-foreground px-2 py-1 text-xs">
        <Button size="icon" variant="ghost" className="h-11 w-11 text-card-foreground" title="Зменшити" onClick={() => zoomBy(1 / 1.2)} aria-label="Зменшити"><Minus className="h-4 w-4" /></Button>
        <span className="w-10 text-center">{Math.round(z * 100)}%</span>
        <Button size="icon" variant="ghost" className="h-11 w-11 text-card-foreground" title="Збільшити" onClick={() => zoomBy(1.2)} aria-label="Збільшити"><Plus className="h-4 w-4" /></Button>
        <Button size="icon" variant="ghost" className="h-11 w-11 text-card-foreground" title="Скинути" aria-label="Скинути" onClick={() => { setZ(1); setOff({ x: 0, y: 0 }); }}><RotateCcw className="h-4 w-4" /></Button>
        <Button size="icon" variant="ghost" className="h-11 w-11 text-card-foreground" title="Згорнути все" aria-label="Згорнути все" onClick={() => setOpen(new Set())}><Shrink className="h-4 w-4" /></Button>
        <Button size="icon" variant="ghost" className="h-11 w-11 text-card-foreground" title="Розгорнути все" aria-label="Розгорнути все" onClick={() => setOpen(new Set(stats.keys()))}><Expand className="h-4 w-4" /></Button>
        <Button size="icon" variant="ghost" className="h-11 w-11 text-card-foreground" title="Повний екран" aria-label="Повний екран" onClick={() => box.current?.parentElement?.requestFullscreen?.()}><Maximize2 className="h-4 w-4" /></Button>
      </div>
    </div>
  );
}

function ListView({ rows, stats, canEdit, onEdit, onDelete }: { rows: Row[]; stats: Map<string, any> } & Omit<Props, 'rows'>) {
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<'target' | 'level' | 'name'>('name');
  const [focus, setFocus] = useState('all');
  const byId = new Map(rows.map((r) => [r.id, r]));
  const list = rows
    .filter((r) => r.full_name.toLowerCase().includes(q.toLowerCase()) && (focus === 'all' || r.focus_status === focus))
    .sort((a, b) => sort === 'name' ? a.full_name.localeCompare(b.full_name, 'uk')
      : sort === 'level' ? levelRank(b.current_level) - levelRank(a.current_level)
      : targetLabel(a.target_level).localeCompare(targetLabel(b.target_level), 'uk'));
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <Input className="max-w-xs" placeholder="Пошук за прізвищем" value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label="Сортування партнерів" className="min-h-11 rounded-md border border-input bg-background px-2 text-sm" value={sort} onChange={(e) => setSort(e.target.value as any)}>
          <option value="target">За цілями</option><option value="level">За рівнем</option><option value="name">За іменем</option>
        </select>
        <select aria-label="Фільтр фокусу" className="min-h-11 rounded-md border border-input bg-background px-2 text-sm" value={focus} onChange={(e) => setFocus(e.target.value)}><option value="all">Усі партнери</option><option value="key">Ключові партнери</option><option value="starter">Новачки</option><option value="client">Клієнти</option><option value="paused">Пауза</option></select>
      </div>
      <div className="divide-y divide-border rounded-md border border-border">
        {list.map((r) => {
          const st = stats.get(r.id);
          return (
            <div key={r.id} className="flex flex-wrap items-center gap-2 p-2 text-sm">
              <div className="min-w-0 basis-full sm:basis-auto flex-1">
                <p className="font-medium break-words">{r.full_name}</p>
                <p className="text-xs text-muted-foreground">Рівень {st?.depth ?? 0} · Спонсор: {r.sponsor_id ? byId.get(r.sponsor_id)?.full_name || '—' : '—'} · у глибині {st?.down || 0}</p>
              </div>
              <Badge variant="secondary">{levelLabel(r.current_level)}</Badge>
              <span className="text-sm text-primary break-words">Ціль: {targetLabel(r.target_level)}</span>
              <span className="text-xs text-muted-foreground">{focusLabel(r)}</span>
              <Button variant="outline" size="sm" className="min-h-11" onClick={() => onEdit(r)}>Ціль і план</Button>
              {r.phone && <a href={`tel:${r.phone}`} className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted" aria-label="Подзвонити"><Phone className="h-4 w-4" /></a>}
              {canEdit && <Button size="icon" variant="ghost" className="h-9 w-9" onClick={() => onDelete(r.id)} aria-label="Видалити"><Trash2 className="h-4 w-4 text-destructive" /></Button>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
