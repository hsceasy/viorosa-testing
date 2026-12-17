-- Apply to a TEST Supabase project first. No teacher access in this migration.
create table if not exists public.daily_bloom_state (
 student_id uuid not null references public.students(id) on delete cascade,
 storage_key text not null check (storage_key in ('vm.daily.nsw7.v1','viorosa.y7.preview.v1')),
 payload jsonb not null check (jsonb_typeof(payload)='object' and octet_length(payload::text)<=2000000),
 primary key(student_id,storage_key)
);
alter table public.daily_bloom_state enable row level security;
revoke all on public.daily_bloom_state from anon, authenticated;
grant select,insert,update on public.daily_bloom_state to authenticated;
create policy bloom_own_select on public.daily_bloom_state for select to authenticated using (exists(select 1 from public.students s where s.id=student_id and s.auth_user_id=auth.uid()));
create policy bloom_own_insert on public.daily_bloom_state for insert to authenticated with check (exists(select 1 from public.students s where s.id=student_id and s.auth_user_id=auth.uid()));
create policy bloom_own_update on public.daily_bloom_state for update to authenticated using (exists(select 1 from public.students s where s.id=student_id and s.auth_user_id=auth.uid())) with check (exists(select 1 from public.students s where s.id=student_id and s.auth_user_id=auth.uid()));
