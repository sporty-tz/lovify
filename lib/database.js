import { supabase } from "./supabase";

// ==================== PROFILE ====================

export async function getProfile(userId) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();
  return { data, error };
}

export async function updateProfile(userId, updates) {
  const { data, error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", userId)
    .select()
    .single();
  return { data, error };
}

// ==================== USER PHOTOS ====================

export async function getUserPhotos(userId) {
  const { data, error } = await supabase
    .from("user_photos")
    .select("*")
    .eq("user_id", userId)
    .order("order_index");
  return { data, error };
}

export async function addUserPhoto(
  userId,
  photoUrl,
  orderIndex,
  isPrimary = false,
) {
  const { data, error } = await supabase
    .from("user_photos")
    .insert({
      user_id: userId,
      photo_url: photoUrl,
      order_index: orderIndex,
      is_primary: isPrimary,
    })
    .select()
    .single();
  return { data, error };
}

export async function deleteUserPhoto(photoId) {
  const { data, error } = await supabase
    .from("user_photos")
    .delete()
    .eq("id", photoId);
  return { data, error };
}

// ==================== USER INTERESTS ====================

export async function getUserInterests(userId) {
  const { data, error } = await supabase
    .from("user_interests")
    .select("*")
    .eq("user_id", userId);
  return { data, error };
}

export async function setUserInterests(userId, interests) {
  // Remove existing interests
  await supabase.from("user_interests").delete().eq("user_id", userId);

  if (interests.length === 0) return { data: [], error: null };

  const rows = interests.map((interest) => ({
    user_id: userId,
    interest,
  }));

  const { data, error } = await supabase
    .from("user_interests")
    .insert(rows)
    .select();
  return { data, error };
}

// ==================== SWIPES & MATCHES ====================

export async function createSwipe(swiperId, swipedId, action) {
  const { data, error } = await supabase
    .from("swipes")
    .insert({ swiper_id: swiperId, swiped_id: swipedId, action })
    .select()
    .single();
  return { data, error };
}

export async function getMatches(userId) {
  const { data, error } = await supabase
    .from("matches")
    .select(
      `
      *,
      user1:profiles!matches_user1_id_fkey(*),
      user2:profiles!matches_user2_id_fkey(*)
    `,
    )
    .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)
    .eq("is_active", true)
    .order("matched_at", { ascending: false });
  return { data, error };
}

// ==================== CONVERSATIONS & MESSAGES ====================

export async function getConversations(userId) {
  const { data, error } = await supabase
    .from("conversations")
    .select(
      `
      *,
      match:matches!conversations_match_id_fkey(
        user1:profiles!matches_user1_id_fkey(id, full_name, avatar_url, is_online),
        user2:profiles!matches_user2_id_fkey(id, full_name, avatar_url, is_online)
      )
    `,
    )
    .order("last_message_at", { ascending: false });
  return { data, error };
}

export async function getMessages(conversationId) {
  const { data, error } = await supabase
    .from("messages")
    .select(
      `
      *,
      sender:profiles!messages_sender_id_fkey(id, full_name, avatar_url)
    `,
    )
    .eq("conversation_id", conversationId)
    .order("created_at");
  return { data, error };
}

export async function sendMessage(
  conversationId,
  senderId,
  content,
  messageType = "text",
) {
  const { data, error } = await supabase
    .from("messages")
    .insert({
      conversation_id: conversationId,
      sender_id: senderId,
      content,
      message_type: messageType,
    })
    .select()
    .single();
  return { data, error };
}

// ==================== AI CHARACTERS ====================

export async function getAiCharacters(creatorId) {
  const { data, error } = await supabase
    .from("ai_characters")
    .select(
      `
      *,
      ai_character_photos(*),
      ai_character_interests(*)
    `,
    )
    .eq("creator_id", creatorId)
    .order("created_at", { ascending: false });
  return { data, error };
}

export async function createAiCharacter(creatorId, character) {
  const { data, error } = await supabase
    .from("ai_characters")
    .insert({ creator_id: creatorId, ...character })
    .select()
    .single();
  return { data, error };
}

export async function updateAiCharacter(characterId, updates) {
  const { data, error } = await supabase
    .from("ai_characters")
    .update(updates)
    .eq("id", characterId)
    .select()
    .single();
  return { data, error };
}

// ==================== USER SETTINGS ====================

export async function getUserSettings(userId) {
  const { data, error } = await supabase
    .from("user_settings")
    .select("*")
    .eq("id", userId)
    .single();
  return { data, error };
}

export async function updateUserSettings(userId, updates) {
  const { data, error } = await supabase
    .from("user_settings")
    .update(updates)
    .eq("id", userId)
    .select()
    .single();
  return { data, error };
}

// ==================== REPORTS ====================

export async function createReport(
  reporterId,
  reportedId,
  reason,
  description,
) {
  const { data, error } = await supabase
    .from("reports")
    .insert({
      reporter_id: reporterId,
      reported_id: reportedId,
      reason,
      description,
    })
    .select()
    .single();
  return { data, error };
}

// ==================== PAYMENT METHODS ====================

export async function getPaymentMethods(userId) {
  const { data, error } = await supabase
    .from("payment_methods")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  return { data, error };
}

export async function addPaymentMethod(userId, method) {
  const { data, error } = await supabase
    .from("payment_methods")
    .insert({ user_id: userId, ...method })
    .select()
    .single();
  return { data, error };
}

export async function deletePaymentMethod(paymentId) {
  const { data, error } = await supabase
    .from("payment_methods")
    .delete()
    .eq("id", paymentId);
  return { data, error };
}

// ==================== SUBSCRIPTIONS ====================

export async function getSubscription(userId) {
  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .eq("status", "active")
    .single();
  return { data, error };
}

// ==================== PHOTO UPLOAD ====================

export async function uploadPhoto(bucket, userId, file, fileName) {
  const filePath = `${userId}/${fileName}`;
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file, { upsert: true });

  if (error) return { url: null, error };

  const { data: urlData } = supabase.storage
    .from(bucket)
    .getPublicUrl(filePath);

  return { url: urlData.publicUrl, error: null };
}

// ==================== DISCOVER PROFILES ====================

export async function getDiscoverProfiles(userId, limit = 20) {
  // Get profiles the user hasn't swiped on yet
  const { data, error } = await supabase
    .from("profiles")
    .select(
      `
      *,
      user_photos(*),
      user_interests(*)
    `,
    )
    .neq("id", userId)
    .not(
      "id",
      "in",
      `(SELECT swiped_id FROM swipes WHERE swiper_id = '${userId}')`,
    )
    .limit(limit);
  return { data, error };
}
