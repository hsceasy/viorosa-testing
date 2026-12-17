-- Run after daily-bloom-state.sql, in a TEST project only.
-- Teachers receive completion dates only, never student answer payloads.
create or replace function public.daily_bloom_class_completion(p_class_id uuid,p_start date,p_end date)
returns table(student_id uuid,bloom_date date)
language plpgsql security definer set search_path = '' as $$
begin
 if p_start is null or p_end is null or p_end < p_start or p_end-p_start > 6 then raise exception 'Invalid week'; end if;
 if not exists(select 1 from public.classes c join public.teachers t on t.id=c.teacher_id where c.id=p_class_id and c.teacher_id=auth.uid() and t.is_approved) then raise exception 'Class unavailable' using errcode='42501'; end if;
 return query select s.id, d.day::date
 from public.students s join public.daily_bloom_state b on b.student_id=s.id and b.storage_key='vm.daily.nsw7.v1'
 cross join lateral generate_series(p_start::timestamp,p_end::timestamp,interval '1 day') d(day)
 where s.class_id=p_class_id and b.payload->'days'->to_char(d.day,'YYYY-MM-DD')->'finished'='true'::jsonb
 and case when jsonb_typeof(b.payload->'days'->to_char(d.day,'YYYY-MM-DD')->'answers')='array' then jsonb_array_length(b.payload->'days'->to_char(d.day,'YYYY-MM-DD')->'answers')=5 else false end;
end; $$;
revoke all on function public.daily_bloom_class_completion(uuid,date,date) from public,anon;
grant execute on function public.daily_bloom_class_completion(uuid,date,date) to authenticated;
