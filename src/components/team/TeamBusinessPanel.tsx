import RewardsCalculator from './RewardsCalculator';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Calculator, BookOpen, Network, GraduationCap, CalendarDays, Plus, Trash2, Phone, ChevronLeft, ChevronRight, Maximize2, Link2 } from 'lucide-react';
import { toast } from 'sonner';
import { presentationLink, newMeetingRoomUrl, isMeetingRoom } from '@/lib/presentation';
import { TeamLiveBanner } from './TeamLiveStage';
import { TeamStructure } from './TeamStructure';
import { TeamChat } from './TeamChat';
import { SlideViewer } from './SlideViewer';
import { resolveSlideUrl } from '@/lib/slideUrl';
import { SlideEditor } from './SlideEditor';
import { extractPptxSlideImages, toWebp } from '@/lib/pptxSlides';
import { MessageCircle, UserRound, Images } from 'lucide-react';
import { TeamAlbums } from './TeamAlbums';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { nameMatches } from '@/lib/nameSearch';
import { Users, Pencil } from 'lucide-react';
import { levelLabel, targetLabel, focusLabel, isActivePartner, goalProgress, type TeamPlanning } from '@/lib/teamPlanning';
import { TeamPlanningFields } from './TeamPlanningFields';
import { Progress } from '@/components/ui/progress';
import { Target } from 'lucide-react';

const sb = supabase as any;

/* ---------------- Матеріали ---------------- */
const MAT_CATS = [
  { value: 'presentation', label: 'Презентації' },
  { value: 'product', label: 'Продукти' },
  { value: 'script', label: 'Скрипти' },
  { value: 'plan', label: 'Маркетинг-план' },
];
const BUILTIN = [
  { category: 'script', title: 'Запрошення на зустріч', body: 'Привіт! Я зараз розвиваю власну справу й шукаю цілеспрямованих людей. Не обіцяю, що це для тебе, але хочу показати — знайдеш 30 хвилин у четвер або суботу?' },
  { category: 'script', title: '«Це піраміда?»', body: 'Ні. У піраміді заробляють за реєстрацію людей. Тут дохід нараховується лише з товарообігу реальних продуктів, і партнер може заробляти більше за свого спонсора.' },
  { category: 'script', title: '«У мене немає часу»', body: 'Саме тому я тобі й пропоную: бізнес будується у вільний час, 6–10 годин на тиждень. Давай покажу, як це роблять зайняті люди.' },
  { category: 'script', title: '«Я не вмію продавати»', body: 'І не треба. Ми ділимося продуктами, якими користуємося самі, і навчаємо інших робити так само. Спонсор допомагає на кожній зустрічі.' },
  { category: 'product', title: 'Nutrilite', body: 'Вітаміни та харчові добавки з рослин, вирощених на власних органічних фермах.' },
  { category: 'product', title: 'eSpring', body: 'Система очищення води для дому.' },
  { category: 'product', title: 'iCook', body: 'Посуд для приготування їжі без олії зі збереженням вітамінів.' },
  { category: 'product', title: 'Artistry', body: 'Догляд за шкірою та декоративна косметика.' },
  { category: 'product', title: 'Amway Home', body: 'Концентровані засоби для прибирання та прання.' },
  { category: 'product', title: 'Glister', body: 'Догляд за ротовою порожниною.' },
];
const PITCH = [
  { t: 'Навіщо нам додатковий дохід?', b: 'Зарплати вистачає «до наступної». Власна справа дає вибір і час.' },
  { t: 'Що таке Amway', b: 'Компанія з 1959 року, присутня у понад 100 країнах, власні виробництва та ферми.' },
  { t: 'Як формується дохід', b: 'Ви користуєтеся продуктами та ділитеся ними. Бали всієї команди формують ваш відсоток від 3% до 21%.' },
  { t: 'Приклад', b: 'Ви + 3 партнери по 300 балів = 1200 PV = рівень 9%.' },
  { t: 'Наша підтримка', b: 'Спонсор, школа новачка, щотижневі зустрічі та готові матеріали в цьому кабінеті.' },
  { t: 'Наступний крок', b: 'Реєстрація, перше замовлення та зустріч зі спонсором протягом 72 годин.' },
];

function Pitch() {
  const [i, setI] = useState(0);
  const [full, setFull] = useState(false);
  const slide = (
    <div className={`flex flex-col justify-center items-center text-center gap-4 p-6 ${full ? 'fixed inset-0 z-50 bg-background' : 'min-h-[260px]'}`}>
      <p className="text-xs text-muted-foreground">{i + 1} / {PITCH.length}</p>
      <h3 className="text-2xl md:text-4xl font-bold">{PITCH[i].t}</h3>
      <p className="text-base md:text-xl text-muted-foreground max-w-2xl">{PITCH[i].b}</p>
      <div className="flex gap-2">
        <Button variant="outline" className="h-11" disabled={i === 0} onClick={() => setI(i - 1)}><ChevronLeft className="h-4 w-4" /></Button>
        <Button variant="outline" className="h-11" disabled={i === PITCH.length - 1} onClick={() => setI(i + 1)}><ChevronRight className="h-4 w-4" /></Button>
        <Button variant="ghost" className="h-11" onClick={() => setFull(!full)}><Maximize2 className="h-4 w-4 mr-1" />{full ? 'Закрити' : 'На весь екран'}</Button>
      </div>
    </div>
  );
  return <Card>{slide}</Card>;
}

function Materials({ orgId, canEdit }: { orgId: string; canEdit: boolean }) {
  const { user } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [busy, setBusy] = useState('');
  const uploadDeck = async (files: FileList | null) => {
    if (!files?.length || !user?.id) return;
    if (!form.title.trim()) return toast.error('Спочатку вкажіть назву презентації');
    try {
      let blobs: Blob[] = [];
      const list = [...files];
      if (list.some((f) => /\.pptx$/i.test(f.name))) {
        setBusy('Читаю слайди…');
        const deck = list.find((f) => /\.pptx$/i.test(f.name));
        if (!deck) return;
        blobs = await extractPptxSlideImages(deck);
      } else blobs = list.filter((f) => f.type.startsWith('image/')).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
      if (!blobs.length) return toast.error('У файлі не знайдено слайдів-картинок');
      if (blobs.length > 80) return toast.error('Максимум 80 слайдів');
      const stamp = Date.now(); const urls: string[] = [];
      for (let k = 0; k < blobs.length; k++) {
        setBusy(`Завантажую слайд ${k + 1} з ${blobs.length}…`);
        const webp = await toWebp(blobs[k]);
        const path = `${user.id}/team-slides/${orgId}/${stamp}/${String(k + 1).padStart(2, '0')}.webp`;
        const { error } = await supabase.storage.from('posts').upload(path, webp, { contentType: 'image/webp' });
        if (error) throw error;
        urls.push(supabase.storage.from('posts').getPublicUrl(path).data.publicUrl);
      }
      const { error } = await sb.from('team_materials').insert({ organization_id: orgId, category: 'presentation', title: form.title.trim(), body: form.body.slice(0, 10000) || null, slides: urls });
      if (error) throw error;
      toast.success(`Презентацію додано: ${urls.length} слайдів`);
      setForm({ title: '', body: '', url: '' }); load();
    } catch (e: any) { toast.error(e?.message?.includes('PowerPoint') ? e.message : 'Не вдалося завантажити презентацію'); }
    finally { setBusy(''); }
  };
  const [cat, setCat] = useState('presentation');
  const [form, setForm] = useState({ title: '', body: '', url: '' });
  const load = useCallback(async () => {
    const { data } = await sb.from('team_materials').select('*').eq('organization_id', orgId).order('sort_order').order('created_at');
    setItems(data || []);
  }, [orgId]);
  useEffect(() => { load(); }, [load]);
  const save = async () => {
    if (!form.title.trim()) return toast.error('Вкажіть назву');
    if (form.url && !/^https?:\/\//i.test(form.url)) return toast.error('Посилання має починатися з http(s)://');
    const { error } = await sb.from('team_materials').insert({ organization_id: orgId, category: cat, title: form.title.trim(), body: form.body.slice(0, 10000) || null, url: form.url || null });
    if (error) return toast.error('Не вдалося зберегти');
    setForm({ title: '', body: '', url: '' }); load();
  };
  const list = [...BUILTIN.filter((b) => b.category === cat), ...items.filter((x) => x.category === cat)];
  return (
    <div className="space-y-3">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {MAT_CATS.map((c) => <Button key={c.value} size="sm" variant={cat === c.value ? 'default' : 'outline'} onClick={() => setCat(c.value)}>{c.label}</Button>)}
      </div>
      {cat === 'presentation' && <Pitch />}
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((m: any, idx) => (
          <Card key={m.id || idx} className={`p-4 space-y-1 ${openId === m.id || editId === m.id ? 'sm:col-span-2' : ''}`}>
            <div className="flex items-start justify-between gap-2">
              <p className="font-semibold">{m.title}</p>
              {m.id && canEdit && <Button size="icon" variant="ghost" className="h-9 w-9" onClick={async () => { await sb.from('team_materials').delete().eq('id', m.id); load(); }}><Trash2 className="h-4 w-4 text-destructive" /></Button>}
            </div>
            {m.body && <p className="text-sm text-muted-foreground whitespace-pre-wrap">{m.body}</p>}
            {m.url && <a href={m.url} target="_blank" rel="noreferrer" className="text-sm text-primary underline">Відкрити</a>}
            {m.slides?.length > 0 && canEdit && editId !== m.id && <Button size="sm" variant="outline" onClick={() => { setEditId(m.id); setOpenId(null); }}>Змінити слайди</Button>}
            {editId === m.id ? <SlideEditor material={m} orgId={orgId} onDone={() => { setEditId(null); load(); }} /> : m.slides?.length > 0 && (openId === m.id
              ? <><SlideViewer slides={m.slides} title={m.title} /><Button size="sm" variant="ghost" onClick={() => setOpenId(null)}>Згорнути</Button></>
              : <button className="block w-full text-left" onClick={() => setOpenId(m.id)}>
                  <img src={resolveSlideUrl(m.slides[0])} alt={m.title} loading="lazy" className="w-full rounded-md aspect-video object-cover" />
                  <span className="text-sm text-primary">▶ Переглянути презентацію · {m.slides.length} слайдів</span>
                </button>)}
          </Card>
        ))}
      </div>
      {canEdit && (
        <Card className="p-4 space-y-2">
          <p className="font-medium text-sm">Додати матеріал у «{MAT_CATS.find((c) => c.value === cat)?.label}»</p>
          <Input placeholder="Назва" value={form.title} maxLength={200} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Textarea placeholder="Текст (необов'язково)" value={form.body} maxLength={10000} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          <Input placeholder="Посилання на файл чи відео (необов'язково)" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} />
          <div className="flex flex-wrap gap-2">
            <Button onClick={save} disabled={!!busy}><Plus className="h-4 w-4 mr-1" />Додати</Button>
            {cat === 'presentation' && (
              <label className={`inline-flex h-10 items-center rounded-md border border-input px-3 text-sm cursor-pointer hover:bg-muted ${busy ? 'pointer-events-none opacity-60' : ''}`}>
                <input type="file" className="hidden" multiple accept=".pptx,image/*" onChange={(e) => { uploadDeck(e.target.files); e.target.value = ''; }} />
                {busy || 'Завантажити презентацію (.pptx або картинки)'}
              </label>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}

/* ---------------- Структура команди ---------------- */
const coupleName = (r: any) => (r.co_full_name ? `${r.full_name} та ${r.co_full_name}` : r.full_name);
const isMine = (r: any, uid?: string) => !!uid && (r.user_id === uid || r.co_user_id === uid);
function subtreeOf(rows: any[], rootId: string): any[] {
  const out: any[] = []; const stack = [rootId]; const seen = new Set<string>();
  while (stack.length) {
    const id = stack.pop(); if (!id || seen.has(id)) continue; seen.add(id);
    const r = rows.find((x) => x.id === id); if (r) out.push(r);
    rows.filter((x) => x.sponsor_id === id).forEach((c) => stack.push(c.id));
  }
  return out;
}

function EditPartnerDialog({ row, rows, canEdit, onClose, onDone }: { row: any | null; rows: any[]; canEdit: boolean; onClose: () => void; onDone: () => void }) {
  const { user } = useAuth();
  const [f, setF] = useState<any>({});
  useEffect(() => { if (row) setF({ full_name: row.full_name || '', phone: row.phone || '', co_full_name: row.co_full_name || '', co_phone: row.co_phone || '', current_level: row.current_level, target_level: row.target_level, focus_status: row.focus_status || 'starter', target_note: row.target_note || '', target_date: row.target_date, goal_actions: row.goal_actions || [], sponsor_id: row.sponsor_id || '', active: row.status !== 'inactive', is_platinum: !!row.is_platinum }); }, [row]);
  const banned = useMemo(() => new Set(row ? subtreeOf(rows, row.id).map((x) => x.id) : []), [row, rows]);
  const own = row && isMine(row, user?.id);
  const lockSponsor = !canEdit && own;
  const options = rows.filter((r) => !banned.has(r.id));
  const save = async () => {
    if (!f.full_name?.trim()) return toast.error("Вкажіть ім'я");
    const { error } = await sb.from('team_partners').update({
      full_name: f.full_name.trim(), phone: f.phone || null, co_full_name: f.co_full_name.trim() || null, co_phone: f.co_phone || null,
      target_level: f.target_level || null, focus_status: f.focus_status, target_note: f.target_note, target_date: f.target_date || null, goal_actions: f.goal_actions, sponsor_id: f.sponsor_id || null,
      ...(canEdit ? { current_level: f.current_level || null } : {}),
      ...(canEdit || !own ? { status: f.active ? 'partner' : 'inactive' } : {}),
      ...(canEdit ? { is_platinum: !!f.is_platinum } : {}),
    }).eq('id', row.id);
    if (error) return toast.error(error.message || 'Не вдалося зберегти');
    toast.success(f.sponsor_id !== (row.sponsor_id || '') ? 'Партнера разом з гілкою перенесено' : 'Зміни збережено'); onDone();
  };
  return (
    <Dialog open={!!row} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader><DialogTitle>Редагування · {row && coupleName(row)}</DialogTitle></DialogHeader>
        <div className="grid gap-2 sm:grid-cols-2">
          <Input placeholder="Ім'я та прізвище" maxLength={150} value={f.full_name || ''} onChange={(e) => setF({ ...f, full_name: e.target.value })} />
          <Input placeholder="Телефон" maxLength={30} value={f.phone || ''} onChange={(e) => setF({ ...f, phone: e.target.value })} />
          <Input placeholder="Чоловік/дружина" maxLength={150} value={f.co_full_name || ''} onChange={(e) => setF({ ...f, co_full_name: e.target.value })} />
          <Input placeholder="Телефон пари" maxLength={30} value={f.co_phone || ''} onChange={(e) => setF({ ...f, co_phone: e.target.value })} />
          <select disabled={lockSponsor} className="h-10 rounded-md border border-input bg-card px-2 text-sm" value={f.sponsor_id || ''} onChange={(e) => setF({ ...f, sponsor_id: e.target.value })}>
            {(canEdit || !row?.sponsor_id) && <option value="">Без спонсора (верх)</option>}
            {options.map((r) => <option key={r.id} value={r.id}>Спонсор: {coupleName(r)}</option>)}
          </select>
        </div>
        <TeamPlanningFields value={f} onChange={(patch) => setF({ ...f, ...patch })} canConfirmLevel={canEdit} />
        {(canEdit || !own) && (
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input type="checkbox" className="h-5 w-5" checked={f.active ?? true} onChange={(e) => setF({ ...f, active: e.target.checked })} />
            Активний у бізнесі <span className="text-xs text-muted-foreground">(неактивного не бачить його нижня лінія)</span>
          </label>
        )}
        {canEdit && (
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input type="checkbox" className="h-5 w-5" checked={!!f.is_platinum} onChange={(e) => setF({ ...f, is_platinum: e.target.checked })} />
            💎 Платиновий спонсор
          </label>
        )}
        <p className="text-xs text-muted-foreground">{lockSponsor ? 'Свого спонсора може змінити лише керівник команди.' : 'Зміна спонсора переносить партнера разом з усією його структурою.'}</p>
        <Button onClick={save}>Зберегти</Button>
      </DialogContent>
    </Dialog>
  );
}

function BindSlot({ row, co, profiles, onDone }: { row: any; co: boolean; profiles: any[]; onDone: () => void }) {
  const [q, setQ] = useState('');
  const uid = co ? row.co_user_id : row.user_id;
  const name = co ? row.co_full_name : row.full_name;
  const cur = uid ? profiles.find((p) => p.id === uid) : null;
  const res = q.trim().length < 2 ? [] : profiles.filter((p) => nameMatches(q, p.full_name)).slice(0, 6);
  const bind = async (id: string | null) => {
    const { error } = await sb.rpc('bind_team_partner', { _partner_id: row.id, _user_id: id, _as_co: co });
    if (error) return toast.error(error.message || 'Не вдалося прикріпити акаунт');
    toast.success(id ? 'Акаунт прикріплено — кабінет відкрито' : 'Акаунт відкріплено'); setQ(''); onDone();
  };
  return (
    <div className="space-y-2 rounded-lg border border-border p-3">
      <p className="text-sm font-semibold">{co ? 'Чоловік/дружина' : 'Основний партнер'} · {name}</p>
      {uid ? (
        <div className="flex items-center gap-3">
          <img src={cur?.avatar_url || '/placeholder.svg'} alt="" className="h-9 w-9 rounded-full object-cover" />
          <span className="flex-1 font-medium">{cur?.full_name || 'Акаунт прикріплено'}</span>
          <Button size="sm" variant="outline" className="min-h-10" onClick={() => bind(null)}>Відкріпити</Button>
        </div>
      ) : (
        <>
          <Input placeholder="Знайти акаунт у соцмережі" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="space-y-1 max-h-56 overflow-y-auto">
            {res.map((p) => (
              <button key={p.id} onClick={() => bind(p.id)} className="flex w-full min-h-11 items-center gap-3 rounded-lg px-2 hover:bg-muted text-left">
                <img src={p.avatar_url || '/placeholder.svg'} alt="" className="h-9 w-9 rounded-full object-cover" />
                <span className="font-medium">{p.full_name}</span>
              </button>
            ))}
            {q.trim().length >= 2 && res.length === 0 && <p className="text-sm text-muted-foreground py-2">Нікого не знайдено. Місце чекатиме на реєстрацію.</p>}
          </div>
        </>
      )}
    </div>
  );
}

function BindDialog({ row, onClose, onDone }: { row: any | null; onClose: () => void; onDone: () => void }) {
  const [profiles, setProfiles] = useState<any[]>([]);
  useEffect(() => { if (row) supabase.rpc('get_safe_public_profiles').then(({ data }) => setProfiles((data as any[]) || [])); }, [row?.id]);
  return (
    <Dialog open={!!row} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle>Акаунти · {row && coupleName(row)}</DialogTitle></DialogHeader>
        {row && <BindSlot key={'m' + row.id} row={row} co={false} profiles={profiles} onDone={onDone} />}
        {row?.co_full_name && <BindSlot key={'c' + row.id} row={row} co profiles={profiles} onDone={onDone} />}
        {row && !row.co_full_name && <p className="text-xs text-muted-foreground">Щоб прикріпити акаунт чоловіка/дружини, спершу впишіть пару через «Редагувати».</p>}
      </DialogContent>
    </Dialog>
  );
}

function TeamTree({ orgId, canEdit }: { orgId: string; canEdit: boolean }) {
  const { user } = useAuth();
  const [rows, setRows] = useState<any[]>([]);
  const [scope, setScope] = useState<'all' | 'mine'>('all');
  const empty = { full_name: '', phone: '', sponsor_id: '', co_full_name: '', co_phone: '' };
  const [planning, setPlanning] = useState<TeamPlanning>({ focus_status: 'starter', goal_actions: [] });
  const [form, setForm] = useState(empty);
  const [bindId, setBindId] = useState<string | null>(null);
  const bindRow = rows.find((r) => r.id === bindId) || null;
  const [editT, setEditT] = useState<any | null>(null);
  const load = useCallback(async () => {
    const { data } = await sb.from('team_partners').select('*').eq('organization_id', orgId).order('created_at');
    setRows(data || []);
  }, [orgId]);
  useEffect(() => { load(); }, [load]);
  const me = rows.find((r) => isMine(r, user?.id));
  const visible = useMemo(() => {
    if (canEdit && scope === 'all') return rows;
    return me ? subtreeOf(rows, me.id) : [];
  }, [rows, canEdit, scope, me]);
  const canAdd = canEdit || !!me;
  const upline = useMemo(() => {
    const out: any[] = []; let cur = me;
    let guard = 0;
    while (cur?.sponsor_id && out.length < 3 && guard++ < 50) { const s = rows.find((r) => r.id === cur.sponsor_id); if (!s) break; if (s.status !== 'inactive') out.push(s); cur = s; }
    return out;
  }, [rows, me]);

  const add = async () => {
    if (!form.full_name.trim()) return toast.error("Вкажіть ім'я");
    const sponsor = form.sponsor_id || (!canEdit ? me?.id : '') || null;
    const { error } = await sb.from('team_partners').insert({
      organization_id: orgId, full_name: form.full_name.trim(), phone: form.phone || null, sponsor_id: sponsor,
      target_level: planning.target_level || null, focus_status: planning.focus_status, target_note: planning.target_note || '', target_date: planning.target_date || null, goal_actions: planning.goal_actions || [],
      ...(canEdit ? { current_level: planning.current_level || null } : {}),
      co_full_name: form.co_full_name.trim() || null, co_phone: form.co_phone || null,
    });
    if (error) return toast.error('Не вдалося додати партнера');
    toast.success('Місце в структурі створено'); setForm(empty); setPlanning({ focus_status: 'starter', goal_actions: [] }); load();
  };
  const hints = visible.filter((r) => r.target_level && isActivePartner(r));
  const display = useMemo(() => visible.map((r) => ({ ...r, full_name: coupleName(r) })), [visible]);

  if (!canEdit && !me) return <Card className="p-6 text-center text-sm text-muted-foreground">Вашого місця ще немає в дереві команди. Попросіть свого спонсора або лідера створити місце та прикріпити ваш акаунт.</Card>;

  return (
    <div className="space-y-3">
      {canEdit && me && (
        <div className="flex gap-1">
          <Button size="sm" variant={scope === 'all' ? 'default' : 'outline'} onClick={() => setScope('all')}>Уся команда</Button>
          <Button size="sm" variant={scope === 'mine' ? 'default' : 'outline'} onClick={() => setScope('mine')}>Моя гілка</Button>
        </div>
      )}
      {upline.length > 0 && (!canEdit || scope === 'mine') && (
        <Card className="p-3 space-y-2">
          <p className="font-semibold text-sm">Спонсорська лінія</p>
          <div className="flex flex-wrap gap-2">
            {upline.map((s, i) => (
              <div key={s.id} className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm">
                <p className="text-xs text-muted-foreground">{['Ваш спонсор', 'Вищий спонсор', 'Лідер лінії'][i]}</p>
                <p className="font-medium">{coupleName(s)}</p>
                {s.phone && <a href={`tel:${s.phone}`} className="text-xs text-primary">{s.phone}</a>}
              </div>
            ))}
          </div>
        </Card>
      )}
      {hints.length > 0 && <div className="border-l-2 border-primary pl-3 space-y-2">
        <p className="font-semibold text-sm">Цілі команди · {hints.length}</p>
        {hints.slice(0, 8).map((r) => <div key={r.id} className="flex flex-wrap items-center gap-2 text-sm"><span className="min-w-0 break-words">{coupleName(r)} → <b>{targetLabel(r.target_level)}</b></span><Button variant="ghost" size="sm" onClick={() => setEditT(r)}><Target className="h-4 w-4 mr-1" />План</Button></div>)}
      </div>}
      <TeamStructure rows={display} canEdit={canEdit} onEdit={(r) => setEditT(rows.find((x) => x.id === r.id))} onDelete={async (id) => { if (confirm('Видалити партнера?')) { await sb.from('team_partners').delete().eq('id', id); load(); } }} />

      {canAdd && visible.length > 0 && (
        <Card className="p-3 space-y-1">
          <p className="font-semibold text-sm px-1">Керування місцями та акаунтами</p>
          {visible.map((r) => (
            <div key={r.id} className="flex flex-wrap items-center gap-2 rounded-lg px-1 py-1.5 hover:bg-muted/40">
              <div className="min-w-0 flex-1">
                <p className="font-medium break-words">{coupleName(r)}{isMine(r, user?.id) && <Badge className="ml-2" variant="secondary">Це ви</Badge>}{r.status === 'inactive' && <Badge className="ml-2" variant="outline">Неактивний</Badge>}{r.is_platinum && <Badge className="ml-2">💎 Платиновий</Badge>}</p>
                <p className="text-xs text-muted-foreground">
                  {r.co_full_name ? `${r.full_name}: ${r.user_id ? 'прикріплено' : 'очікує'} · ${r.co_full_name}: ${r.co_user_id ? 'прикріплено' : 'очікує'}` : (r.user_id ? 'Акаунт прикріплено' : 'Очікує реєстрації')}
                </p>
              </div>
              <Button size="sm" variant="outline" className="min-h-10" onClick={() => setForm({ ...empty, sponsor_id: r.id })}><Plus className="h-4 w-4 mr-1" />Під цього</Button>
              <Button size="sm" variant="outline" className="min-h-10" onClick={() => setEditT(r)}><Pencil className="h-4 w-4 mr-1" />Редагувати</Button>
              <Button size="sm" className="min-h-10" variant={(r.user_id && (!r.co_full_name || r.co_user_id)) ? 'outline' : 'default'} onClick={() => setBindId(r.id)}>{r.co_full_name ? <Users className="h-4 w-4 mr-1" /> : <Link2 className="h-4 w-4 mr-1" />}{r.co_full_name ? 'Акаунти пари' : 'Акаунт'}</Button>
            </div>
          ))}
        </Card>
      )}

      {canAdd && (
        <Card className="p-4 space-y-2">
          <p className="font-semibold text-sm">Нове місце в структурі {form.sponsor_id && <>під «{coupleName(rows.find((r) => r.id === form.sponsor_id) || {})}»</>}</p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            <Input placeholder="Ім'я та прізвище" value={form.full_name} maxLength={150} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
            <Input placeholder="Телефон" value={form.phone} maxLength={30} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <Input placeholder="Чоловік/дружина (необов'язково)" value={form.co_full_name} maxLength={150} onChange={(e) => setForm({ ...form, co_full_name: e.target.value })} />
            <Input placeholder="Телефон пари" value={form.co_phone} maxLength={30} onChange={(e) => setForm({ ...form, co_phone: e.target.value })} />
            <select className="h-10 rounded-md border border-input bg-card px-2 text-sm" value={form.sponsor_id} onChange={(e) => setForm({ ...form, sponsor_id: e.target.value })}>
              {canEdit ? <option value="">Без спонсора (верх)</option> : <option value="">Спонсор: я</option>}
              {visible.map((r) => <option key={r.id} value={r.id}>Спонсор: {coupleName(r)}</option>)}
            </select>
          </div>
          <TeamPlanningFields value={planning} onChange={(patch) => setPlanning({ ...planning, ...patch })} canConfirmLevel={canEdit} />
          <Button onClick={add}><Plus className="h-4 w-4 mr-1" />Створити місце</Button>
          <p className="text-xs text-muted-foreground">Якщо людина ще не має акаунта — місце чекатиме, а після реєстрації натисніть «Прикріпити акаунт».</p>
        </Card>
      )}
      <EditPartnerDialog row={editT} rows={canEdit ? rows : visible} canEdit={canEdit} onClose={() => setEditT(null)} onDone={() => { setEditT(null); load(); }} />
      <BindDialog row={bindRow} onClose={() => setBindId(null)} onDone={load} />
    </div>
  );
}

/* ---------------- Школа новачка ---------------- */
const STEPS = [
  { key: 'register', t: 'Реєстрація та вхід в особистий кабінет' },
  { key: 'first_order', t: 'Перше особисте замовлення продуктів' },
  { key: 'goals', t: 'Записати свою мету: навіщо мені бізнес' },
  { key: 'list100', t: 'Скласти список 100 знайомих' },
  { key: 'calls5', t: 'Зробити перші 5 дзвінків разом зі спонсором' },
  { key: 'meeting', t: 'Призначити першу домашню чи онлайн-презентацію' },
  { key: 'plan', t: 'Розібрати маркетинг-план у симуляторі' },
  { key: 'event', t: 'Відвідати командну зустріч' },
];
function School({ orgId }: { orgId: string }) {
  const { user } = useAuth();
  const [done, setDone] = useState<Set<string>>(new Set());
  const load = useCallback(async () => {
    if (!user?.id) return;
    const { data } = await sb.from('team_onboarding').select('step_key').eq('organization_id', orgId).eq('user_id', user.id);
    setDone(new Set((data || []).map((x: any) => x.step_key)));
  }, [orgId, user?.id]);
  useEffect(() => { load(); }, [load]);
  const toggle = async (key: string) => {
    if (!user) return;
    const on = done.has(key);
    const { error } = on
      ? await sb.from('team_onboarding').delete().eq('organization_id', orgId).eq('user_id', user.id).eq('step_key', key)
      : await sb.from('team_onboarding').insert({ organization_id: orgId, user_id: user.id, step_key: key });
    if (error) return toast.error('Не вдалося зберегти. Можливо, ви ще не учасник команди.');
    load();
  };
  const pct = Math.round((done.size / STEPS.length) * 100);
  return (
    <Card className="p-4 space-y-3">
      <div>
        <p className="font-semibold">Перші 72 години — {pct}%</p>
        <div className="h-2 rounded-full bg-muted mt-2"><div className="h-2 rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} /></div>
      </div>
      {STEPS.map((s, i) => (
        <label key={s.key} className="flex items-center gap-3 min-h-11 cursor-pointer">
          <Checkbox checked={done.has(s.key)} onCheckedChange={() => toggle(s.key)} />
          <span className={done.has(s.key) ? 'line-through text-muted-foreground' : ''}>{i + 1}. {s.t}</span>
        </label>
      ))}
    </Card>
  );
}

/* ---------------- Події ---------------- */
const EVENT_KINDS: Record<string, string> = { meeting: 'Бізнес-зустріч', seminar: 'Семінар', zoom: 'Онлайн-зустріч', client: 'День клієнта' };
function Events({ orgId, canEdit }: { orgId: string; canEdit: boolean }) {
  const { user } = useAuth();
  const [rows, setRows] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [decks, setDecks] = useState<any[]>([]);
  useEffect(() => { sb.from('team_materials').select('id,title,slides').eq('organization_id', orgId).neq('slides', '{}').then(({ data }: any) => setDecks(data || [])); }, [orgId]);
  const empty = { title: '', kind: 'zoom', starts_at: '', location: '', link: '', description: '', is_public: true, duration_minutes: 90, format: 'stream', material_id: '' };
  const [form, setForm] = useState(empty);
  const load = useCallback(async () => {
    const since = new Date(Date.now() - 86400000).toISOString();
    const [{ data }, l] = await Promise.all([
      sb.from('team_events').select('*').eq('organization_id', orgId).gte('starts_at', since).order('starts_at').limit(50),
      sb.from('team_presentation_leads').select('*').eq('organization_id', orgId).order('created_at', { ascending: false }).limit(100),
    ]);
    setRows(data || []); setLeads(l.data || []);
  }, [orgId]);
  useEffect(() => { load(); }, [load]);
  const add = async () => {
    if (!form.title.trim() || !form.starts_at) return toast.error('Вкажіть назву та дату');
    const link = form.format === 'room' ? (form.link || newMeetingRoomUrl()) : form.link;
    if (form.format === 'stream' && form.link && !/^https?:\/\//i.test(form.link)) return toast.error('Посилання має починатися з http(s)://');
    const { error } = await sb.from('team_events').insert({ organization_id: orgId, title: form.title.trim(), kind: form.kind, starts_at: new Date(form.starts_at).toISOString(), location: form.location || null, link: link || null, description: form.description.trim() || null, is_public: form.is_public, duration_minutes: Math.min(600, Math.max(15, Number(form.duration_minutes) || 90)), created_by: user?.id ?? null, material_id: form.material_id || null });
    if (error) return toast.error('Не вдалося додати подію');
    setForm(empty); load();
  };
  const copyLink = async (id: string) => {
    const url = presentationLink(window.location.origin, id, user?.id);
    try { await navigator.clipboard.writeText(url); toast.success('Ваше особисте посилання скопійовано'); }
    catch { window.prompt('Скопіюйте посилання', url); }
  };
  const titleOf = (id: string) => rows.find((r) => r.id === id)?.title || 'Презентація';
  return (
    <div className="space-y-3">
      {rows.length === 0 ? <Card className="p-6 text-center text-sm text-muted-foreground">Найближчих подій немає</Card> : rows.map((e) => (
        <Card key={e.id} className="p-4 flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="font-semibold">{e.title}</p>
            <p className="text-sm text-muted-foreground">{new Date(e.starts_at).toLocaleString('uk-UA', { dateStyle: 'medium', timeStyle: 'short' })}{e.location ? ` · ${e.location}` : ''}</p>
          </div>
          <Badge variant="outline">{EVENT_KINDS[e.kind] || e.kind}</Badge>
          {isMeetingRoom(e.link) && <Badge variant="secondary">Відеокімната</Badge>}
          {e.is_public && <Badge>Для гостей</Badge>}
          {e.is_public && <Button size="sm" variant="secondary" className="h-10" onClick={() => copyLink(e.id)}><Link2 className="h-4 w-4 mr-1" />Запросити друзів</Button>}
          {e.link && <Button asChild size="sm" className="h-10"><a href={e.link} target="_blank" rel="noreferrer">Приєднатися</a></Button>}
          {canEdit && <Button size="icon" variant="ghost" onClick={async () => { if (!confirm('Видалити подію?')) return; await sb.from('team_events').delete().eq('id', e.id); load(); }}><Trash2 className="h-4 w-4 text-destructive" /></Button>}
        </Card>
      ))}
      {canEdit && (
        <Card className="p-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          <Input placeholder="Назва події" value={form.title} maxLength={200} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <select className="h-10 rounded-md border border-input bg-background px-2 text-sm" value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })}>
            {Object.entries(EVENT_KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <Input type="datetime-local" value={form.starts_at} onChange={(e) => setForm({ ...form, starts_at: e.target.value })} />
          <Input placeholder="Місце" value={form.location} maxLength={200} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <select className="h-10 rounded-md border border-input bg-background px-2 text-sm" value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value, link: '' })}>
            <option value="stream">Трансляція зі сцени (YouTube / Vimeo)</option>
            <option value="room">Відеокімната команди (усі з камерами)</option>
          </select>
          <select className="h-10 rounded-md border border-input bg-background px-2 text-sm" value={form.material_id} onChange={(e) => setForm({ ...form, material_id: e.target.value })}>
            <option value="">Без слайдів</option>
            {decks.map((d) => <option key={d.id} value={d.id}>Слайди: {d.title}</option>)}
          </select>
          {form.format === 'stream'
            ? <Input placeholder="Посилання на трансляцію (YouTube Live, Vimeo, Zoom)" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} />
            : <p className="text-sm text-muted-foreground self-center">Кімнату буде створено автоматично</p>}
          <Input type="number" min={15} max={600} placeholder="Тривалість, хв" value={form.duration_minutes} onChange={(e) => setForm({ ...form, duration_minutes: Number(e.target.value) })} />
          <Textarea className="sm:col-span-2 lg:col-span-3" placeholder="Опис для гостей" maxLength={2000} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <label className="flex items-center gap-2 min-h-11 text-sm sm:col-span-2"><Checkbox checked={form.is_public} onCheckedChange={(v) => setForm({ ...form, is_public: !!v })} />Гостьова презентація — доступна за посиланням до кінця наступного дня</label>
          <Button onClick={add}><Plus className="h-4 w-4 mr-1" />Додати подію</Button>
        </Card>
      )}
      <Card className="p-4 space-y-2">
        <p className="font-medium">Заявки гостей ({leads.length})</p>
        {leads.length === 0 ? <p className="text-sm text-muted-foreground">Поки немає заявок. Натисніть «Запросити друзів» і надішліть посилання.</p> : leads.map((l) => (
          <div key={l.id} className="border-b last:border-0 py-2 text-sm">
            <p className="font-medium">{l.name}{l.phone && <> · <a className="text-primary" href={`tel:${l.phone}`}>{l.phone}</a></>}</p>
            <p className="text-muted-foreground">{titleOf(l.event_id)} · {new Date(l.created_at).toLocaleString('uk-UA', { dateStyle: 'short', timeStyle: 'short' })}</p>
            {l.message && <p className="whitespace-pre-wrap">{l.message}</p>}
          </div>
        ))}
      </Card>
    </div>
  );
}

/* ---------------- Мій кабінет ---------------- */
function MyCabinet({ orgId, isLeader }: { orgId: string; isLeader: boolean }) {
  const { user } = useAuth();
  const [rows, setRows] = useState<any[]>([]);
  const [steps, setSteps] = useState(0);
  useEffect(() => {
    (async () => {
      const [{ data }, o] = await Promise.all([
        sb.from('team_partners').select('*').eq('organization_id', orgId),
        user?.id ? sb.from('team_onboarding').select('step_key').eq('organization_id', orgId).eq('user_id', user.id) : Promise.resolve({ data: [] }),
      ]);
      setRows(data || []); setSteps((o.data || []).length);
      const { data: pl } = await sb.rpc('get_my_team_platinum', { _org_id: orgId });
      setPlat(pl?.[0] || null);
    })();
  }, [orgId, user?.id]);
  const [plat, setPlat] = useState<any>(null);
  const me = rows.find((r) => r.user_id === user?.id || r.co_user_id === user?.id);
  const sponsor = me?.sponsor_id ? rows.find((r) => r.id === me.sponsor_id) : null;
  const [editingGoal, setEditingGoal] = useState(false);
  const [draft, setDraft] = useState<TeamPlanning>({});
  const [saving, setSaving] = useState(false);
  const firstLine = me ? rows.filter((r) => r.sponsor_id === me.id) : [];
  const newbie = !isLeader && (!me?.current_level || me.current_level === '0');
  const school = Math.round((steps / STEPS.length) * 100);
  const ownBranch = me ? subtreeOf(rows, me.id) : [];
  const teamRows = isLeader ? rows : ownBranch;
  const pulse = teamRows.filter((r) => r.target_level && isActivePartner(r)).slice(0, 8);
  const saveGoal = async () => {
    if (!me || saving) return;
    setSaving(true);
    const patch = { target_level: draft.target_level || null, target_note: draft.target_note || '', target_date: draft.target_date || null, focus_status: draft.focus_status || 'starter', goal_actions: draft.goal_actions || [] };
    const { data, error } = await sb.from('team_partners').update(patch).eq('id', me.id).select('*').single();
    setSaving(false);
    if (error) return toast.error('Не вдалося зберегти ціль');
    setRows((prev) => prev.map((r) => r.id === me.id ? data : r)); setEditingGoal(false); toast.success('План збережено');
  };

  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Card className="p-4 space-y-1">
        <p className="text-xs text-muted-foreground">{isLeader ? 'Кабінет лідера' : newbie ? 'Кабінет новачка' : 'Кабінет партнера'}</p>
        {me ? <>
          <p className="text-xl font-bold break-words">{levelLabel(me.current_level)}</p>
          <p className="text-sm text-muted-foreground">Підтверджений рівень</p>
          <p className="flex items-start gap-2 font-semibold text-primary"><Target className="h-5 w-5 shrink-0" /><span className="break-words">{targetLabel(me.target_level)}</span></p>
          {me.target_date && <p className="text-sm">До {new Date(me.target_date + 'T12:00:00').toLocaleDateString('uk-UA')}</p>}
          {me.target_note && <p className="text-sm whitespace-pre-wrap break-words">{me.target_note}</p>}
          <Badge variant="secondary">{focusLabel(me)}</Badge>
          {(me.goal_actions || []).length > 0 && <div className="space-y-2 pt-2"><p className="text-sm">Виконання плану · {goalProgress(me.goal_actions)}%</p><Progress value={goalProgress(me.goal_actions)} />{me.goal_actions.map((action: { text: string; done: boolean }, i: number) => <p key={i} className={`text-sm break-words ${action.done ? 'line-through text-muted-foreground' : ''}`}>{action.done ? '✓' : '○'} {action.text}</p>)}</div>}
          <p className="text-sm pt-2">Перша лінія: <b>{firstLine.length}</b></p>
          <Button variant="outline" className="mt-2" onClick={() => { setDraft(me); setEditingGoal(true); }}><Pencil className="h-4 w-4 mr-2" />Моя ціль і план</Button>
        </> : <p className="text-sm text-muted-foreground">Вашого профілю ще немає в структурі. Попросіть лідера прив'язати вас.</p>}
      </Card>
      {sponsor && (
        <Card className="p-4 space-y-2">
          <p className="text-xs text-muted-foreground">Мій спонсор</p>
          <p className="font-semibold">{sponsor.co_full_name ? `${sponsor.full_name} та ${sponsor.co_full_name}` : sponsor.full_name}</p>
          {sponsor.phone && <div className="flex gap-2 flex-wrap">
            <Button asChild size="sm"><a href={`tel:${sponsor.phone}`}><Phone className="h-4 w-4 mr-1" />Узгодити цілі</a></Button>
            <Button asChild size="sm" variant="outline"><a href={`viber://chat?number=${encodeURIComponent(sponsor.phone.replace(/[^\d+]/g, ''))}`}>Viber</a></Button>
          </div>}
        </Card>
      )}
      {plat && (
        <Card className="p-4 space-y-2 border-primary/40">
          <p className="text-xs text-muted-foreground">💎 Мій платиновий спонсор</p>
          <p className="font-semibold">{plat.co_full_name ? `${plat.full_name} та ${plat.co_full_name}` : plat.full_name}</p>
          {plat.phone && <Button asChild size="sm" variant="outline"><a href={`tel:${plat.phone}`}><Phone className="h-4 w-4 mr-1" />Подзвонити</a></Button>}
        </Card>
      )}
      {!isLeader && (
        <Card className="p-4 space-y-2">
          <p className="font-semibold text-sm">Школа новачка — {school}%</p>
          <div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: `${school}%` }} /></div>
          <p className="text-xs text-muted-foreground">Пройдіть усі кроки у вкладці «Школа новачка».</p>
        </Card>
      )}
      {teamRows.length > 0 && <div className="space-y-2 border-t border-border pt-4 md:col-span-2">
        <p className="font-semibold">Пульс команди</p>
        <p className="text-sm text-muted-foreground">Партнерів: {teamRows.length} · активних: {teamRows.filter(isActivePartner).length} · із цілями: {teamRows.filter((r) => r.target_level).length}</p>
        {pulse.length ? pulse.map((r) => <div key={r.id} className="flex flex-wrap justify-between gap-2 border-b border-border py-2 text-sm"><span className="break-words">{coupleName(r)} → <b>{targetLabel(r.target_level)}</b></span><span className="text-muted-foreground">План: {goalProgress(r.goal_actions)}%</span></div>) : <p className="text-sm text-muted-foreground">Цілі ще не заплановані</p>}
      </div>}
      <Dialog open={editingGoal} onOpenChange={setEditingGoal}><DialogContent className="max-h-[90dvh] overflow-y-auto"><DialogHeader><DialogTitle>Моя ціль і план</DialogTitle></DialogHeader><TeamPlanningFields value={draft} onChange={(patch) => setDraft({ ...draft, ...patch })} /><Button onClick={saveGoal} disabled={saving}>{saving ? 'Збереження…' : 'Зберегти план'}</Button></DialogContent></Dialog>
    </div>
  );
}

export function TeamBusinessPanel({ orgId, canEdit }: { orgId: string; canEdit: boolean }) {
  return (
    <>
    <TeamLiveBanner orgId={orgId} />
    <Tabs defaultValue="me">
      <TabsList className="flex-wrap h-auto mb-3 gap-1 rounded-2xl border bg-card p-1.5 shadow-card [&>button]:rounded-xl [&>button]:px-3 [&>button]:py-2 [&>button[data-state=active]]:bg-secondary [&>button[data-state=active]]:text-secondary-foreground">
        <TabsTrigger value="me"><UserRound className="h-4 w-4 mr-1" />Мій кабінет</TabsTrigger>
        <TabsTrigger value="chat"><MessageCircle className="h-4 w-4 mr-1" />Чат команди</TabsTrigger>
        <TabsTrigger value="plan"><Calculator className="h-4 w-4 mr-1" />Маркетинг-план</TabsTrigger>
        <TabsTrigger value="materials"><BookOpen className="h-4 w-4 mr-1" />Матеріали</TabsTrigger>
        <TabsTrigger value="tree"><Network className="h-4 w-4 mr-1" />Структура</TabsTrigger>
        <TabsTrigger value="school"><GraduationCap className="h-4 w-4 mr-1" />Школа новачка</TabsTrigger>
        <TabsTrigger value="events"><CalendarDays className="h-4 w-4 mr-1" />Події</TabsTrigger>
        <TabsTrigger value="life"><Images className="h-4 w-4 mr-1" />Життя команди</TabsTrigger>
      </TabsList>
      <TabsContent value="life"><TeamAlbums orgId={orgId} /></TabsContent>
      <TabsContent value="me"><MyCabinet orgId={orgId} isLeader={canEdit} /></TabsContent>
      <TabsContent value="chat"><TeamChat orgId={orgId} canEdit={canEdit} /></TabsContent>
      <TabsContent value="plan"><RewardsCalculator /></TabsContent>
      <TabsContent value="materials"><Materials orgId={orgId} canEdit={canEdit} /></TabsContent>
      <TabsContent value="tree"><TeamTree orgId={orgId} canEdit={canEdit} /></TabsContent>
      <TabsContent value="school"><School orgId={orgId} /></TabsContent>
      <TabsContent value="events"><Events orgId={orgId} canEdit={canEdit} /></TabsContent>
    </Tabs>
    </>
  );
}
