import { createClient } from "npm:@supabase/supabase-js@2";
import { RoomServiceClient, WebhookReceiver } from "npm:livekit-server-sdk@2.9.6";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const apiKey = Deno.env.get("LIVEKIT_API_KEY");
  const apiSecret = Deno.env.get("LIVEKIT_API_SECRET");
  const livekitUrl = Deno.env.get("LIVEKIT_URL");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const authHeader = req.headers.get("Authorization");

  if (!apiKey || !apiSecret || !livekitUrl || !supabaseUrl || !serviceRoleKey) {
    return new Response("Server configuration missing", { status: 500 });
  }
  if (!authHeader) return new Response("Missing webhook signature", { status: 401 });

  const rawBody = await req.text();
  let event: any;
  try {
    const receiver = new WebhookReceiver(apiKey, apiSecret);
    event = await receiver.receive(rawBody, authHeader);
  } catch (_error) {
    return new Response("Invalid webhook signature", { status: 401 });
  }

  const roomName = event?.room?.name;
  const eventName = event?.event;
  if (!roomName || !["participant_joined", "participant_left", "room_finished"].includes(eventName)) {
    return new Response("Ignored", { status: 200, headers: corsHeaders });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const roomService = new RoomServiceClient(livekitUrl, apiKey, apiSecret);

  let query = supabase.from("live_rooms").select("id,host_id,status,livekit_room").eq("livekit_room", roomName);
  let { data: room, error } = await query.maybeSingle();

  // Existing rooms may leave livekit_room null; livekit-token uses 1world-{live_rooms.id}.
  if (!room && roomName.startsWith("1world-")) {
    const possibleId = roomName.slice("1world-".length);
    const fallback = await supabase.from("live_rooms")
      .select("id,host_id,status,livekit_room")
      .eq("id", possibleId)
      .maybeSingle();
    room = fallback.data;
    error = fallback.error;
  }
  if (error) return new Response("Could not look up live room", { status: 500 });
  if (!room) return new Response("Room not found", { status: 200, headers: corsHeaders });

  if (eventName === "room_finished") {
    const { error: updateError } = await supabase.from("live_rooms")
      .update({ status: "ended", ended_at: new Date().toISOString(), viewer_count: 0 })
      .eq("id", room.id);
    if (updateError) return new Response("Could not finish room", { status: 500 });
    return new Response("OK", { status: 200, headers: corsHeaders });
  }

  if (room.status !== "live") return new Response("Room is not live", { status: 200, headers: corsHeaders });

  try {
    const participants = await roomService.listParticipants(roomName);
    const viewers = participants.filter((participant: any) => participant.identity !== room.host_id).length;
    const { error: updateError } = await supabase.from("live_rooms")
      .update({ viewer_count: viewers })
      .eq("id", room.id)
      .eq("status", "live");
    if (updateError) return new Response("Could not update viewer count", { status: 500 });
  } catch (_error) {
    return new Response("Could not read LiveKit participants", { status: 502 });
  }

  return new Response("OK", { status: 200, headers: corsHeaders });
});
