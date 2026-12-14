insert into storage.buckets (id, name, public)
values ('onboard-examples', 'onboard-examples', true)
on conflict (id) do update
set public = excluded.public;

create policy "Public access for the onboard example bucket"
on storage.objects
for select
to public
using (bucket_id = 'onboard-examples');