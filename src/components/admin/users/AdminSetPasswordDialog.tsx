import { useState } from 'react';
import { Copy, Eye, EyeOff, RefreshCw, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import PasswordRequirements from '@/components/auth/PasswordRequirements';
import { generateAdminPassword, isStrongAdminPassword } from '@/lib/adminPassword';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Props {
  user: { id: string; full_name?: string; email?: string };
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AdminSetPasswordDialog({ user, open, onOpenChange }: Props) {
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [errorText, setErrorText] = useState('');
  const close = (next: boolean) => {
    if (saving) return;
    if (!next) { setPassword(''); setVisible(false); setSaved(false); setErrorText(''); }
    onOpenChange(next);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(password); toast.success('Пароль скопійовано'); }
    catch { toast.error('Не вдалося скопіювати. Виділіть пароль вручну'); }
  };
  const save = async () => {
    if (!isStrongAdminPassword(password) || saving || saved) return;
    setSaving(true); setErrorText('');
    try {
      const { data, error } = await supabase.functions.invoke('admin-set-user-password', {
        body: { targetUserId: user.id, password },
      });
      if (error) {
        const response = error.context;
        const details = response instanceof Response ? await response.json().catch(() => null) : null;
        setErrorText(details?.error || 'Не вдалося встановити пароль. Перевірте з’єднання та права доступу');
        return;
      }
      if (!data?.success) { setErrorText(data?.error || 'Не вдалося встановити пароль'); return; }
      setSaved(true);
      toast.success('Новий пароль встановлено');
    } catch { setErrorText('Немає з’єднання із сервісом. Спробуйте ще раз'); }
    finally { setSaving(false); }
  };
  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-w-md" onInteractOutside={(event) => { if (saving) event.preventDefault(); }} onEscapeKeyDown={(event) => { if (saving) event.preventDefault(); }}>
        <DialogHeader>
          <DialogTitle>Встановити пароль</DialogTitle>
          <DialogDescription className="break-words">{user.full_name || 'Користувач'}<br />{user.email}</DialogDescription>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">Підтвердьте особу користувача перед зміною. Старий пароль більше не діятиме. Передайте новий особисто або через перевірений приватний канал.</p>
        <div className="space-y-3">
          <Label htmlFor="admin-new-password">Новий пароль</Label>
          <div className="flex gap-2">
            <Input id="admin-new-password" type={visible ? 'text' : 'password'} value={password} disabled={saving || saved} autoComplete="new-password" className="min-w-0" onChange={(event) => setPassword(event.target.value)} />
            <Button variant="outline" size="icon" className="shrink-0" title={visible ? 'Приховати пароль' : 'Показати пароль'} aria-label={visible ? 'Приховати пароль' : 'Показати пароль'} onClick={() => setVisible(!visible)}>{visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</Button>
            <Button variant="outline" size="icon" className="shrink-0" title="Скопіювати пароль" aria-label="Скопіювати пароль" disabled={!password} onClick={copy}><Copy className="h-4 w-4" /></Button>
          </div>
          {!saved && <>
            <Button variant="outline" className="w-full gap-2" disabled={saving} onClick={() => { setPassword(generateAdminPassword()); setErrorText(''); }}><RefreshCw className="h-4 w-4" />Згенерувати надійний пароль</Button>
            <PasswordRequirements password={password} />
          </>}
          {errorText && <p role="alert" className="text-sm text-destructive">{errorText}</p>}
          {saved && <p role="status" className="text-sm text-primary">Пароль встановлено. Користувач може увійти з email і цим паролем. Після входу попросіть його змінити пароль на власний.</p>}
        </div>
        <DialogFooter>
          <Button variant="outline" disabled={saving} onClick={() => close(false)}>Закрити</Button>
          {!saved && <Button className="gap-2" disabled={saving || !isStrongAdminPassword(password)} onClick={save}><KeyRound className="h-4 w-4" />{saving ? 'Збереження…' : 'Встановити пароль'}</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}