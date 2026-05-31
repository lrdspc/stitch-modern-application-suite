create or replace function public.custom_access_token_hook(event jsonb)
returns jsonb language plpgsql as $$
begin
  return event;
end;
$$;
