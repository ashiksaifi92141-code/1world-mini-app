-- Fix recursive RLS on conversation_members without changing message data.
-- The old "Conversation participants visible" policy queried conversation_members
-- from its own SELECT policy, which caused infinite recursion.

create or replace function public.is_conversation_member(p_conversation_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.conversation_members cm
    where cm.conversation_id = p_conversation_id
      and cm.user_id = auth.uid()
  );
$$;

revoke all on function public.is_conversation_member(uuid) from public;
grant execute on function public.is_conversation_member(uuid) to authenticated;

drop policy if exists "Conversation participants visible" on public.conversation_members;
drop policy if exists "Own membership visible" on public.conversation_members;

create policy "Conversation participants visible"
on public.conversation_members
for select
to authenticated
using (public.is_conversation_member(conversation_id));

grant select on public.conversation_members to authenticated;
