CREATE OR REPLACE FUNCTION public.tr_cleanup_posts_storage()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $function$
DECLARE _p text; _url text; _items jsonb := '[]'::jsonb;
BEGIN
  FOR _url IN SELECT DISTINCT u FROM unnest(COALESCE(OLD.media_urls, '{}'::text[]) || ARRAY[OLD.media_url]) AS u WHERE u IS NOT NULL LOOP
    _p := public._path_from_url(_url, 'posts');
    IF _p IS NOT NULL THEN _items := _items || jsonb_build_array(jsonb_build_object('bucket','posts','path',_p)); END IF;
  END LOOP;
  PERFORM public.enqueue_storage_cleanup(_items);
  RETURN OLD;
END $function$;
REVOKE ALL ON FUNCTION public.tr_cleanup_posts_storage() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tr_cleanup_posts_storage() TO service_role;