-- 1WORLD direct messaging: securely create or reuse a 1-to-1 conversation.
-- Existing conversations/messages are not dropped or rewritten.

create or replace function public.get_or_create_direct_conversation(p_other_user uuid)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_user_id uuid := auth.uid();
  v_conversation_id uuid;
begin
  if v_user_id is null then
    raise exception 'You must be signed in to start a conversation.';
  end if;

  if p_other_user is null or p_other_user = v_user_id then
    raise exception 'Choose another 1WORLD member.';
  end if;

  if not exists (select 1 from public.profiles p where p.id = p_other_user) then
    raise exception 'That 1WORLD member could not be found.';
  end if;

  if exists (
    select 1 from public.user_blocks b
    where (b.blocker_id = v_user_id and b.blocked_id = p_other_user)
       or (b.blocker_id = p_other_user and b.blocked_id = v_user_id)
  ) then
    raise exception 'Messaging is unavailable for this member.';
  end if;

  select c.id
    into v_conversation_id
  from public.conversations c
  where c.is_group = false
    and exists (
      select 1 from public.conversation_members m
      where m.conversation_id = c.id and m.user_id = v_user_id
    )
    and exists (
      select 1 from public.conversation_members m
      where m.conversation_id = c.id and m.user_id = p_other_user
    )
    and (
      select count(*) from public.conversation_members m
      where m.conversation_id = c.id
    ) = 2
  order by c.created_at desc
  limit 1;

  if v_conversation_id is not null then
    return v_conversation_id;
  end if;

  insert into public.conversations(is_group, title)
  values (false, null)
  returning id into v_conversation_id;

  insert into public.conversation_members(conversation_id, user_id)
  values (v_conversation_id, v_user_id), (v_conversation_id, p_other_user);

  return v_conversation_id;
end;
$$;

revoke all on function public.get_or_create_direct_conversation(uuid) from public;
grant execute on function public.get_or_create_direct_conversation(uuid) to authenticated;

-- Allow participants to see the other member rows for their own conversations.
drop policy if exists "Conversation participants visible" on public.conversation_members;
create policy "Conversation participants visible"
on public.conversation_members for select to authenticated
using (
  exists (
    select 1 from public.conversation_members own
    where own.conversation_id = conversation_members.conversation_id
      and own.user_id = auth.uid()
  )
);

-- Enable message INSERT events for Supabase Realtime when the standard
-- Supabase publication exists. Safe to re-run.
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (
       select 1 from pg_publication_tables
       where pubname = 'supabase_realtime'
         and schemaname = 'public'
         and tablename = 'messages'
     ) then
    alter publication supabase_realtime add table public.messages;
  end if;
end
$$;
