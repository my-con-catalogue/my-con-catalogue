-- Add Hobbycon 2026 and its A01–A33 booth index.
-- Event dates: 5–6 December 2026, 10:00 AM–8:00 PM at Sabah International Convention Centre.

do $$
declare
  target record;
  sequence_name text;
  highest_id bigint;
  sequence_value bigint;
begin
  for target in
    select table_name from (values ('events'), ('event_booths')) as tables(table_name)
  loop
    sequence_name := pg_get_serial_sequence(format('public.%I', target.table_name), 'id');
    if sequence_name is not null then
      execute format('select coalesce(max(id), 0) from public.%I', target.table_name)
        into highest_id;
      execute format('select last_value from %s', sequence_name::regclass)
        into sequence_value;
      perform setval(sequence_name::regclass, greatest(highest_id, sequence_value), true);
    end if;
  end loop;
end $$;

insert into public.events (
  slug, name, year, display_order, is_upcoming, start_date, end_date,
  location, entry_status, description, logo_url
)
values (
  'hobbycon-2026', 'Hobbycon 2026', 2026, 8, true,
  '2026-12-05', '2026-12-06', 'Sabah International Convention Centre',
  'TBA', '10:00 AM–8:00 PM both days.', '/events/hobbycon-2026-logo.png'
)
on conflict (slug) do update set
  name = excluded.name,
  year = excluded.year,
  display_order = excluded.display_order,
  is_upcoming = excluded.is_upcoming,
  start_date = excluded.start_date,
  end_date = excluded.end_date,
  location = excluded.location,
  description = excluded.description,
  logo_url = excluded.logo_url;

insert into public.event_booths (event_slug, booth_number, display_order)
select 'hobbycon-2026', 'A' || lpad(number::text, 2, '0'), number
from generate_series(1, 33) as booth(number)
on conflict (event_slug, booth_number) do update set display_order = excluded.display_order;
