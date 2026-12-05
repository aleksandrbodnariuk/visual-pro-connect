ALTER TABLE public.team_partners ADD COLUMN current_level text, ADD COLUMN target_level text, ADD COLUMN focus_status text NOT NULL DEFAULT 'starter', ADD COLUMN target_note text NOT NULL DEFAULT '', ADD COLUMN target_date date, ADD COLUMN goal_actions jsonb NOT NULL DEFAULT '[]'::jsonb, ADD COLUMN album_editor_confirmed boolean NOT NULL DEFAULT false;
UPDATE public.team_partners p SET album_editor_confirmed = true WHERE public.team_group_pv(p.id) >= 600;
CREATE OR REPLACE FUNCTION public.team_planning_guard() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 IF NEW.current_level IS NOT NULL AND NEW.current_level NOT IN ('0','3','6','9','12','15','18','21','silver','platinum','emerald','diamond') THEN RAISE EXCEPTION 'Некоректний рівень'; END IF;
 IF NEW.target_level IS NOT NULL AND NEW.target_level NOT IN ('3','6','9','12','15','18','21','bronze_start','bronze_builder','fast_start','silver','platinum','emerald','diamond') THEN RAISE EXCEPTION 'Некоректна ціль'; END IF;
 IF NEW.focus_status NOT IN ('key','starter','client','paused') THEN RAISE EXCEPTION 'Некоректний фокус'; END IF;
 IF length(NEW.target_note) > 1000 THEN RAISE EXCEPTION 'Примітка: максимум 1000 символів'; END IF;
 IF jsonb_typeof(NEW.goal_actions) IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'Некоректний список дій'; END IF;
 IF jsonb_array_length(NEW.goal_actions) > 20 OR EXISTS (SELECT 1 FROM jsonb_array_elements(NEW.goal_actions) a WHERE jsonb_typeof(a) IS DISTINCT FROM 'object' OR jsonb_typeof(a->'text') IS DISTINCT FROM 'string' OR length(a->>'text') NOT BETWEEN 1 AND 200 OR jsonb_typeof(a->'done') IS DISTINCT FROM 'boolean') THEN RAISE EXCEPTION 'Максимум 20 дій, до 200 символів кожна'; END IF;
 IF auth.uid() IS NOT NULL AND NOT public.is_org_manager(NEW.organization_id, auth.uid()) THEN
  IF TG_OP='INSERT' THEN
   IF NEW.current_level IS NOT NULL OR NEW.album_editor_confirmed THEN RAISE EXCEPTION 'Рівень підтверджує керівник'; END IF;
  ELSIF NEW.current_level IS DISTINCT FROM OLD.current_level OR NEW.album_editor_confirmed IS DISTINCT FROM OLD.album_editor_confirmed OR NEW.is_platinum IS DISTINCT FROM OLD.is_platinum THEN RAISE EXCEPTION 'Рівень підтверджує керівник'; END IF;
 END IF;
 NEW.updated_at = now(); RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.team_planning_guard() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER trg_team_planning_guard BEFORE INSERT OR UPDATE ON public.team_partners FOR EACH ROW EXECUTE FUNCTION public.team_planning_guard();
CREATE OR REPLACE FUNCTION public.is_team_album_editor(_org_id uuid, _user_id uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
 SELECT _user_id IS NOT NULL AND (auth.uid() = _user_id OR auth.role() = 'service_role') AND (
 public.is_org_manager(_org_id, _user_id)
 OR EXISTS (SELECT 1 FROM public.organization_members m WHERE m.organization_id=_org_id AND m.user_id=_user_id AND m.role='leader')
 OR EXISTS (SELECT 1 FROM public.team_partners p WHERE p.organization_id=_org_id AND (p.user_id=_user_id OR p.co_user_id=_user_id) AND (p.album_editor_confirmed OR p.current_level IN ('6','9','12','15','18','21','silver','platinum','emerald','diamond'))));
$$;
REVOKE ALL ON FUNCTION public.is_team_album_editor(uuid,uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_team_album_editor(uuid,uuid) TO authenticated, service_role;