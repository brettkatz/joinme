export type FriendshipStatus = "pending" | "accepted" | "declined";
export type PlanVisibility = "friends" | "friends_of_friends";

export type NotificationType =
  | "friend_request"
  | "friend_accepted"
  | "plan_joined"
  | "friend_new_plan"
  | "plan_reminder"
  | "review_prompt";

export interface Profile {
  id: string;
  username: string;
  display_name: string;
  bio: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Friendship {
  user_a: string;
  user_b: string;
  status: FriendshipStatus;
  requested_by: string;
  created_at: string;
  updated_at: string;
}

export interface Plan {
  id: string;
  creator_id: string;
  title: string;
  description: string;
  emoji: string;
  location: string | null;
  date_time: string;
  capacity: number | null;
  visibility: PlanVisibility;
  created_at: string;
  updated_at: string;
}

export interface PlanWithDetails extends Plan {
  creator: Profile;
  attendees: Array<{ user_id: string; joined_at: string; profile: Profile }>;
  attendee_count: number;
  joined: boolean;
  is_fof?: boolean;
  via_friend?: Profile | null;
}

export interface Attendee {
  plan_id: string;
  user_id: string;
  joined_at: string;
}

export interface Review {
  id: string;
  plan_id: string;
  user_id: string;
  content: string | null;
  rating: number | null;
  created_at: string;
}

export interface ReviewWithDetails extends Review {
  user: Profile;
  photos: ReviewPhoto[];
}

export interface ReviewPhoto {
  id: string;
  review_id: string;
  photo_url: string;
  caption: string | null;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  body: string | null;
  reference_id: string | null;
  read: boolean;
  created_at: string;
}
