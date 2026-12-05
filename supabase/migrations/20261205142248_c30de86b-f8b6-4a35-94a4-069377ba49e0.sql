DO $$ DECLARE test_org uuid := gen_random_uuid(); test_partner uuid := gen_random_uuid(); rejected boolean := false; BEGIN
 -- All fixtures are rolled back within this subtransaction, including success.
 BEGIN
 INSERT INTO public.organizations (id,name,type,created_by) VALUES (test_org,'Тест правил планування','other',NULL);
 INSERT INTO public.team_partners(id,organization_id,full_name,target_level,goal_actions) VALUES(test_partner,test_org,'Тест','9','[{"text":"Зустріч","done":false}]');
 BEGIN UPDATE public.team_partners SET goal_actions='[{"text":"Зустріч","done":"yes"}]' WHERE id=test_partner; EXCEPTION WHEN OTHERS THEN rejected := true; END;
 IF NOT rejected THEN RAISE EXCEPTION 'Validation test failed: action done must be boolean'; END IF;
 rejected := false;
 BEGIN UPDATE public.team_partners SET current_level='invalid' WHERE id=test_partner; EXCEPTION WHEN OTHERS THEN rejected := true; END;
 IF NOT rejected THEN RAISE EXCEPTION 'Validation test failed: invalid level accepted'; END IF;
 RAISE SQLSTATE 'P0002' USING MESSAGE='planning validation fixtures rollback';
 EXCEPTION WHEN no_data_found THEN NULL;
 END;
END $$;