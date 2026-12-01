import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import { canResetUserPassword, isStrongAdminPassword } from '../_shared/adminPasswordPolicy.ts';

const schema = z.object({
  targetUserId: z.string().uuid(),
  password: z.string().refine(isStrongAdminPassword),
}).strict();

Deno.serve(async (req) => {
  const respond = (status: number, body: object) => new Response(JSON.stringify(body), {
    status, headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return respond(405, { error: 'Метод не підтримується' });
  const header = req.headers.get('Authorization');
  if (!header?.startsWith('Bearer ')) return respond(401, { error: 'Увійдіть до акаунта' });
  try {
    const url = Deno.env.get('SUPABASE_URL');
    const anon = Deno.env.get('SUPABASE_ANON_KEY');
    const secret = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !anon || !secret) return respond(503, { error: 'Сервіс тимчасово недоступний' });
    // Live server validation rejects expired/revoked sessions; no client role claims are trusted.
    const caller = createClient(url, anon, { auth: { persistSession: false } });
    const { data: identity, error: identityError } = await caller.auth.getUser(header.slice(7));
    if (identityError || !identity.user) return respond(401, { error: 'Сесія завершилася. Увійдіть повторно' });
    const admin = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: actorRows, error: actorError } = await admin.from('user_roles').select('role').eq('user_id', identity.user.id);
    const actorRoles = (actorRows ?? []).map((row) => row.role);
    if (actorError || !canResetUserPassword(actorRoles, [])) return respond(403, { error: 'Доступ лише для адміністратора сайту' });
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return respond(400, { error: 'Перевірте користувача та пароль: від 10 символів, велика й мала літери, цифра, спецсимвол; до 72 байтів' });
    const { targetUserId, password } = parsed.data;
    const [{ data: targetRows, error: targetRolesError }, { data: profile, error: profileError }] = await Promise.all([
      admin.from('user_roles').select('role').eq('user_id', targetUserId),
      admin.from('users').select('founder_admin').eq('id', targetUserId).maybeSingle(),
    ]);
    if (targetRolesError || profileError) return respond(503, { error: 'Не вдалося перевірити права користувача' });
    if (!canResetUserPassword(actorRoles, (targetRows ?? []).map((row) => row.role), profile?.founder_admin === true)) {
      return respond(403, { error: 'Пароль засновника не можна змінювати через адмінпанель' });
    }
    const { data: target, error: targetError } = await admin.auth.admin.getUserById(targetUserId);
    if (targetError || !target.user?.email) return respond(404, { error: 'Користувача з email не знайдено' });
    // Official Auth API owns hashing, identities and metadata. Never write auth.users directly.
    const { error: updateError } = await admin.auth.admin.updateUserById(targetUserId, { password });
    if (updateError) return respond(400, { error: 'Не вдалося встановити пароль. Спробуйте інший надійний пароль або повторіть пізніше' });
    // Audit identifiers only. Never include request bodies, passwords, tokens or provider errors.
    console.info(JSON.stringify({ event: 'admin_password_reset', actor: identity.user.id, target: targetUserId }));
    return respond(200, { success: true });
  } catch {
    return respond(500, { error: 'Не вдалося змінити пароль. Спробуйте пізніше' });
  }
});