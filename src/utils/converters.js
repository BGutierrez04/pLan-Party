import { toDateKey, toTimeKey } from "./dates";

export function toFriend(apiFriend) {
  return {
    id: apiFriend.id ?? apiFriend.username,
    username: apiFriend.username,
    avatarUrl: apiFriend.profile_pic,
  };
}

export function toInstance(apiInstance) {
  const instance = apiInstance;

  const start = new Date(instance.start_time);
  const end = new Date(start.getTime() + instance.duration_minutes * 60 * 1000);

  return {
    id: instance.game_instance_id,
    title: instance.name,
    date: toDateKey(start),
    startTime: toTimeKey(start),
    endTime: toTimeKey(end),
    timezone: start
      .toLocaleTimeString("en-US", { timeZoneName: "short" })
      .split(" ")
      .pop(),
    playerCount: instance.spots_total,
    skillLevel: instance.skill_level,
    game: instance.game_name,
    image: instance.image_url,
  };
}

export function toUser(apiUser) {
  return {
    id: apiUser.user_id,
    username: apiUser.username,
    avatarUrl: apiUser.profile_pic_url ?? null,
  };
}

export function toCalendarEvent(reservation) {
  const instance = reservation.instance;

  const start = new Date(instance.start_time);
  const end = new Date(start.getTime() + instance.duration_minutes * 60 * 1000);

  return {
    id: reservation.id,
    title: instance.name,
    date: toDateKey(start),
    startTime: toTimeKey(start),
    endTime: toTimeKey(end),
    timezone: start
      .toLocaleTimeString("en-US", { timeZoneName: "short" })
      .split(" ")
      .pop(),
    playerCount: instance.spots_total,
    instanceId: instance.game_instance_id,
  };
}

export function toReservation(reservation) {
  return reservation.game_instance_id;
}
