"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type {
  Attendee,
  Friendship,
  Notification,
  Plan,
  PlanVisibility,
  PlanWithDetails,
  Profile,
  Review,
  ReviewPhoto,
  ReviewWithDetails,
} from "./types";
import { pairKey } from "./utils";

// ---------------------------------------------------------------------------
// Seed data
// ---------------------------------------------------------------------------

const IDS = {
  brett: "u-brett",
  nadav: "u-nadav",
  omer: "u-omer",
  maya: "u-maya",
  jordan: "u-jordan",
  sam: "u-sam",
  liya: "u-liya",
  ethan: "u-ethan",
  priya: "u-priya",
} as const;

function daysOffset(days: number, hour = 12, minute = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

function tonightAt(hour: number): string {
  const d = new Date();
  d.setHours(hour, 0, 0, 0);
  if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1);
  return d.toISOString();
}

function accepted(a: string, b: string, requestedBy: string, daysAgo: number): Friendship {
  const [ua, ub] = pairKey(a, b);
  return {
    user_a: ua,
    user_b: ub,
    status: "accepted",
    requested_by: requestedBy,
    created_at: daysOffset(-daysAgo),
    updated_at: daysOffset(-daysAgo),
  };
}

function pending(a: string, b: string, requestedBy: string, daysAgo: number): Friendship {
  const [ua, ub] = pairKey(a, b);
  return {
    user_a: ua,
    user_b: ub,
    status: "pending",
    requested_by: requestedBy,
    created_at: daysOffset(-daysAgo),
    updated_at: daysOffset(-daysAgo),
  };
}

function seed(): StoreState {
  const profiles: Profile[] = [
    {
      id: IDS.brett,
      username: "brett",
      display_name: "Brett Katz",
      bio: "Building something new. Always down for a spontaneous plan.",
      avatar_url: null,
      created_at: daysOffset(-60),
      updated_at: daysOffset(-10),
    },
    {
      id: IDS.nadav,
      username: "nadav",
      display_name: "Nadav Cohen",
      bio: "Tech, comedy, strong espresso.",
      avatar_url: null,
      created_at: daysOffset(-90),
      updated_at: daysOffset(-5),
    },
    {
      id: IDS.omer,
      username: "omer",
      display_name: "Omer Levi",
      bio: "Basketball, trails, half-marathons.",
      avatar_url: null,
      created_at: daysOffset(-120),
      updated_at: daysOffset(-3),
    },
    {
      id: IDS.maya,
      username: "maya",
      display_name: "Maya Rose",
      bio: "Designer by day, baker by night.",
      avatar_url: null,
      created_at: daysOffset(-45),
      updated_at: daysOffset(-5),
    },
    {
      id: IDS.jordan,
      username: "jordan",
      display_name: "Jordan Park",
      bio: "Hiking and film photography.",
      avatar_url: null,
      created_at: daysOffset(-30),
      updated_at: daysOffset(-2),
    },
    {
      id: IDS.sam,
      username: "sam",
      display_name: "Samantha Lee",
      bio: "New to NYC. Say hi!",
      avatar_url: null,
      created_at: daysOffset(-5),
      updated_at: daysOffset(-1),
    },
    {
      id: IDS.liya,
      username: "liya",
      display_name: "Liya Mor",
      bio: "Ceramics studio in Bushwick.",
      avatar_url: null,
      created_at: daysOffset(-200),
      updated_at: daysOffset(-10),
    },
    {
      id: IDS.ethan,
      username: "ethan",
      display_name: "Ethan Wright",
      bio: "Karaoke king.",
      avatar_url: null,
      created_at: daysOffset(-150),
      updated_at: daysOffset(-10),
    },
    {
      id: IDS.priya,
      username: "priya",
      display_name: "Priya Shah",
      bio: null,
      avatar_url: null,
      created_at: daysOffset(-7),
      updated_at: daysOffset(-1),
    },
  ];

  const friendships: Friendship[] = [
    accepted(IDS.brett, IDS.nadav, IDS.nadav, 60),
    accepted(IDS.brett, IDS.omer, IDS.brett, 90),
    accepted(IDS.brett, IDS.maya, IDS.maya, 30),
    accepted(IDS.brett, IDS.jordan, IDS.brett, 20),
    pending(IDS.brett, IDS.sam, IDS.sam, 1),
    accepted(IDS.nadav, IDS.liya, IDS.nadav, 100),
    accepted(IDS.omer, IDS.ethan, IDS.omer, 80),
    accepted(IDS.nadav, IDS.omer, IDS.omer, 40),
    accepted(IDS.maya, IDS.jordan, IDS.jordan, 25),
  ];

  const plans: Plan[] = [
    {
      id: "plan-1",
      creator_id: IDS.nadav,
      title: "Comedy show tonight",
      description:
        "Lineup at the Cellar is stacked tonight. Pulling up around 9, drinks after if you're in.",
      emoji: "🎤",
      location: "Comedy Cellar, 117 MacDougal St",
      date_time: tonightAt(21),
      capacity: 6,
      visibility: "friends",
      created_at: daysOffset(-1),
      updated_at: daysOffset(-1),
    },
    {
      id: "plan-2",
      creator_id: IDS.omer,
      title: "Pickup basketball — 5 on 5",
      description: "McCarren courts. Bring a light and a dark shirt.",
      emoji: "🏀",
      location: "McCarren Park",
      date_time: daysOffset(1, 18),
      capacity: 10,
      visibility: "friends",
      created_at: daysOffset(-2),
      updated_at: daysOffset(-2),
    },
    {
      id: "plan-3",
      creator_id: IDS.maya,
      title: "Coffee + coworking",
      description: "Grab a table at Variety and make it a working afternoon.",
      emoji: "☕",
      location: "Variety Coffee, Greenpoint",
      date_time: daysOffset(2, 13),
      capacity: 4,
      visibility: "friends",
      created_at: daysOffset(-2),
      updated_at: daysOffset(-2),
    },
    {
      id: "plan-4",
      creator_id: IDS.jordan,
      title: "Sunrise hike — Bear Mountain",
      description: "Carpool from Williamsburg at 5am. Easy loop, unreal view at the top.",
      emoji: "🌇",
      location: "Bear Mountain trailhead",
      date_time: daysOffset(5, 5),
      capacity: null,
      visibility: "friends",
      created_at: daysOffset(-3),
      updated_at: daysOffset(-3),
    },
    {
      id: "plan-5",
      creator_id: IDS.liya,
      title: "Pottery night — wheel throwing",
      description: "Monthly throwing session, clay provided, BYOB. Beginners welcome.",
      emoji: "🎨",
      location: "Bushwick Clay Studio",
      date_time: daysOffset(3, 19),
      capacity: 8,
      visibility: "friends_of_friends",
      created_at: daysOffset(-1),
      updated_at: daysOffset(-1),
    },
    {
      id: "plan-6",
      creator_id: IDS.ethan,
      title: "Karaoke showdown",
      description: "Sing Sing basement. No holding back, no judgment.",
      emoji: "🎶",
      location: "Sing Sing Karaoke, E 13th",
      date_time: daysOffset(4, 22),
      capacity: 12,
      visibility: "friends_of_friends",
      created_at: daysOffset(-1),
      updated_at: daysOffset(-1),
    },
    // Past plans
    {
      id: "plan-past-1",
      creator_id: IDS.brett,
      title: "Home-cooked pasta night",
      description: "Made way too much cacio e pepe — glad everyone came hungry.",
      emoji: "🍝",
      location: "My place",
      date_time: daysOffset(-7, 19),
      capacity: 6,
      visibility: "friends",
      created_at: daysOffset(-14),
      updated_at: daysOffset(-14),
    },
    {
      id: "plan-past-2",
      creator_id: IDS.nadav,
      title: "Concert at Baby's All Right",
      description: "New band opening for a friend of mine. Solid show.",
      emoji: "🎸",
      location: "Baby's All Right, Williamsburg",
      date_time: daysOffset(-4, 20),
      capacity: null,
      visibility: "friends",
      created_at: daysOffset(-10),
      updated_at: daysOffset(-10),
    },
  ];

  const attendees: Attendee[] = [
    // plan-1 (Brett not joined yet — prime CTA)
    { plan_id: "plan-1", user_id: IDS.nadav, joined_at: daysOffset(-1) },
    { plan_id: "plan-1", user_id: IDS.maya, joined_at: daysOffset(-1) },
    // plan-2 (Brett already joined, to show the "Joined" state)
    { plan_id: "plan-2", user_id: IDS.omer, joined_at: daysOffset(-2) },
    { plan_id: "plan-2", user_id: IDS.brett, joined_at: daysOffset(-1) },
    { plan_id: "plan-2", user_id: IDS.jordan, joined_at: daysOffset(-1) },
    // plan-3
    { plan_id: "plan-3", user_id: IDS.maya, joined_at: daysOffset(-2) },
    // plan-4
    { plan_id: "plan-4", user_id: IDS.jordan, joined_at: daysOffset(-3) },
    { plan_id: "plan-4", user_id: IDS.omer, joined_at: daysOffset(-2) },
    // plan-5 (FoF)
    { plan_id: "plan-5", user_id: IDS.liya, joined_at: daysOffset(-1) },
    { plan_id: "plan-5", user_id: IDS.nadav, joined_at: daysOffset(-1) },
    // plan-6 (FoF)
    { plan_id: "plan-6", user_id: IDS.ethan, joined_at: daysOffset(-1) },
    // past-1
    { plan_id: "plan-past-1", user_id: IDS.brett, joined_at: daysOffset(-14) },
    { plan_id: "plan-past-1", user_id: IDS.nadav, joined_at: daysOffset(-13) },
    { plan_id: "plan-past-1", user_id: IDS.maya, joined_at: daysOffset(-13) },
    { plan_id: "plan-past-1", user_id: IDS.omer, joined_at: daysOffset(-12) },
    // past-2
    { plan_id: "plan-past-2", user_id: IDS.nadav, joined_at: daysOffset(-10) },
    { plan_id: "plan-past-2", user_id: IDS.brett, joined_at: daysOffset(-9) },
    { plan_id: "plan-past-2", user_id: IDS.omer, joined_at: daysOffset(-8) },
  ];

  const reviews: Review[] = [
    {
      id: "r1",
      plan_id: "plan-past-1",
      user_id: IDS.nadav,
      content: "Brett's pasta is criminally underrated. 10/10 would come again.",
      rating: 5,
      created_at: daysOffset(-6),
    },
    {
      id: "r2",
      plan_id: "plan-past-1",
      user_id: IDS.maya,
      content: "So cozy. Loved the homemade focaccia.",
      rating: 5,
      created_at: daysOffset(-6),
    },
    {
      id: "r3",
      plan_id: "plan-past-1",
      user_id: IDS.omer,
      content: null,
      rating: 4,
      created_at: daysOffset(-6),
    },
    {
      id: "r4",
      plan_id: "plan-past-2",
      user_id: IDS.omer,
      content: "First time at Baby's. Great vibes.",
      rating: 4,
      created_at: daysOffset(-3),
    },
  ];

  const reviewPhotos: ReviewPhoto[] = [
    {
      id: "rp1",
      review_id: "r2",
      photo_url: "https://picsum.photos/seed/pastanight1/600/600",
      caption: null,
      created_at: daysOffset(-6),
    },
    {
      id: "rp2",
      review_id: "r2",
      photo_url: "https://picsum.photos/seed/pastanight2/600/600",
      caption: null,
      created_at: daysOffset(-6),
    },
    {
      id: "rp3",
      review_id: "r4",
      photo_url: "https://picsum.photos/seed/concertvenue/600/600",
      caption: null,
      created_at: daysOffset(-3),
    },
  ];

  const notifications: Notification[] = [
    {
      id: "n1",
      user_id: IDS.brett,
      type: "friend_request",
      title: "Samantha Lee sent you a friend request",
      body: null,
      reference_id: IDS.sam,
      read: false,
      created_at: daysOffset(-1, 10),
    },
    {
      id: "n2",
      user_id: IDS.brett,
      type: "friend_new_plan",
      title: "Nadav just posted a plan",
      body: "Comedy show tonight",
      reference_id: "plan-1",
      read: false,
      created_at: daysOffset(-1, 15),
    },
    {
      id: "n3",
      user_id: IDS.brett,
      type: "plan_joined",
      title: "Jordan joined Sunrise hike — Bear Mountain",
      body: null,
      reference_id: "plan-4",
      read: true,
      created_at: daysOffset(-3),
    },
    {
      id: "n4",
      user_id: IDS.brett,
      type: "review_prompt",
      title: "How was Concert at Baby's All Right?",
      body: "Leave a review so your friends can read it.",
      reference_id: "plan-past-2",
      read: false,
      created_at: daysOffset(-3),
    },
  ];

  return {
    currentUserId: IDS.brett,
    profiles,
    friendships,
    plans,
    attendees,
    reviews,
    reviewPhotos,
    notifications,
  };
}

// ---------------------------------------------------------------------------
// Store types
// ---------------------------------------------------------------------------

interface StoreState {
  currentUserId: string;
  profiles: Profile[];
  friendships: Friendship[];
  plans: Plan[];
  attendees: Attendee[];
  reviews: Review[];
  reviewPhotos: ReviewPhoto[];
  notifications: Notification[];
}

export interface PlanInput {
  title: string;
  description: string;
  emoji: string;
  location: string | null;
  date_time: string;
  capacity: number | null;
  visibility: PlanVisibility;
}

export interface ReviewInput {
  rating: number | null;
  content: string | null;
  photoUrls: string[];
}

export type RelationshipStatus =
  | "self"
  | "friends"
  | "pending_outgoing"
  | "pending_incoming"
  | "none";

interface StoreAPI {
  currentUser: Profile;
  // Selectors
  getProfile(id: string): Profile | undefined;
  getProfileByUsername(username: string): Profile | undefined;
  searchProfiles(query: string): Profile[];
  getFriendIds(userId: string): string[];
  getFriends(userId?: string): Profile[];
  getPendingRequests(): Profile[];
  getRelationship(otherId: string): RelationshipStatus;
  getMutualFriendCount(otherId: string): number;
  getFoFMap(userId: string): Map<string, string>;
  getFeedPlans(): PlanWithDetails[];
  getPlanWithDetails(planId: string): PlanWithDetails | undefined;
  getUpcomingPlansForUser(userId: string): PlanWithDetails[];
  getPastPlansForUser(userId: string): PlanWithDetails[];
  getReviewsForPlan(planId: string): ReviewWithDetails[];
  getReviewsByUser(
    userId: string
  ): Array<ReviewWithDetails & { plan: Plan | null }>;
  hasUserReviewedPlan(userId: string, planId: string): boolean;
  getNotifications(): Notification[];
  getUnreadCount(): number;
  // Actions
  createPlan(input: PlanInput): string;
  cancelPlan(planId: string): void;
  joinPlan(planId: string): void;
  leavePlan(planId: string): void;
  createReview(planId: string, input: ReviewInput): void;
  sendFriendRequest(targetId: string): void;
  respondToFriendRequest(requesterId: string, accept: boolean): void;
  removeFriend(friendId: string): void;
  updateProfile(
    updates: Partial<Pick<Profile, "display_name" | "username" | "bio">>
  ): { ok: true } | { ok: false; error: string };
  markNotificationRead(id: string): void;
  markAllNotificationsRead(): void;
  setCurrentUser(userId: string): void;
}

const StoreContext = createContext<StoreAPI | null>(null);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

function makeId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoreState>(() => seed());

  const api = useMemo<StoreAPI>(() => {
    const userId = state.currentUserId;

    const getProfile = (id: string) => state.profiles.find((p) => p.id === id);
    const getProfileByUsername = (u: string) =>
      state.profiles.find((p) => p.username === u);

    const currentUser = state.profiles.find((p) => p.id === userId)!;

    const getFriendIds = (uid: string): string[] =>
      state.friendships
        .filter(
          (f) =>
            f.status === "accepted" && (f.user_a === uid || f.user_b === uid)
        )
        .map((f) => (f.user_a === uid ? f.user_b : f.user_a));

    const getFriends = (uid: string = userId): Profile[] =>
      getFriendIds(uid)
        .map((id) => getProfile(id))
        .filter(Boolean) as Profile[];

    const getPendingRequests = (): Profile[] => {
      const incoming = state.friendships.filter(
        (f) =>
          f.status === "pending" &&
          (f.user_a === userId || f.user_b === userId) &&
          f.requested_by !== userId
      );
      return incoming
        .map((f) => (f.user_a === userId ? f.user_b : f.user_a))
        .map((id) => getProfile(id))
        .filter(Boolean) as Profile[];
    };

    const getRelationship = (otherId: string): RelationshipStatus => {
      if (otherId === userId) return "self";
      const [a, b] = pairKey(userId, otherId);
      const f = state.friendships.find((x) => x.user_a === a && x.user_b === b);
      if (!f) return "none";
      if (f.status === "accepted") return "friends";
      if (f.status === "pending")
        return f.requested_by === userId ? "pending_outgoing" : "pending_incoming";
      return "none";
    };

    const getMutualFriendCount = (otherId: string): number => {
      const mine = new Set(getFriendIds(userId));
      const theirs = getFriendIds(otherId);
      return theirs.filter((id) => mine.has(id)).length;
    };

    const getFoFMap = (uid: string): Map<string, string> => {
      const friendIds = getFriendIds(uid);
      const map = new Map<string, string>();
      for (const fid of friendIds) {
        const theirs = getFriendIds(fid);
        for (const fof of theirs) {
          if (fof === uid) continue;
          if (friendIds.includes(fof)) continue;
          if (!map.has(fof)) map.set(fof, fid);
        }
      }
      return map;
    };

    const hydratePlan = (
      plan: Plan,
      friendIds: string[],
      fofMap: Map<string, string>
    ): PlanWithDetails => {
      const attendees = state.attendees
        .filter((a) => a.plan_id === plan.id)
        .map((a) => ({
          user_id: a.user_id,
          joined_at: a.joined_at,
          profile: getProfile(a.user_id)!,
        }))
        .filter((a) => !!a.profile);
      const joined = attendees.some((a) => a.user_id === userId);
      const isFof =
        plan.creator_id !== userId && !friendIds.includes(plan.creator_id);
      const viaId = fofMap.get(plan.creator_id);
      const via = viaId ? getProfile(viaId) : null;
      return {
        ...plan,
        creator: getProfile(plan.creator_id)!,
        attendees,
        attendee_count: attendees.length,
        joined,
        is_fof: isFof,
        via_friend: via ?? null,
      };
    };

    const getFeedPlans = (): PlanWithDetails[] => {
      const friendIds = getFriendIds(userId);
      const fofMap = getFoFMap(userId);
      const visible = new Set([userId, ...friendIds, ...fofMap.keys()]);
      const cutoff = Date.now() - 3 * 60 * 60 * 1000;
      const filtered = state.plans
        .filter((p) => visible.has(p.creator_id))
        .filter((p) => new Date(p.date_time).getTime() >= cutoff)
        .filter((p) => {
          if (p.creator_id === userId) return true;
          if (friendIds.includes(p.creator_id)) return true;
          return p.visibility === "friends_of_friends";
        });
      const hydrated = filtered.map((p) => hydratePlan(p, friendIds, fofMap));
      const sortByDate = (a: PlanWithDetails, b: PlanWithDetails) =>
        +new Date(a.date_time) - +new Date(b.date_time);
      const direct = hydrated.filter((p) => !p.is_fof).sort(sortByDate);
      const fof = hydrated.filter((p) => p.is_fof).sort(sortByDate);
      return [...direct, ...fof];
    };

    const getPlanWithDetails = (planId: string): PlanWithDetails | undefined => {
      const plan = state.plans.find((p) => p.id === planId);
      if (!plan) return undefined;
      const friendIds = getFriendIds(userId);
      const fofMap = getFoFMap(userId);
      return hydratePlan(plan, friendIds, fofMap);
    };

    const getUpcomingPlansForUser = (uid: string): PlanWithDetails[] => {
      const friendIds = getFriendIds(userId);
      const fofMap = getFoFMap(userId);
      const attendedIds = new Set(
        state.attendees.filter((a) => a.user_id === uid).map((a) => a.plan_id)
      );
      const nowIso = Date.now();
      const plans = state.plans.filter(
        (p) =>
          (p.creator_id === uid || attendedIds.has(p.id)) &&
          new Date(p.date_time).getTime() >= nowIso
      );
      return plans
        .map((p) => hydratePlan(p, friendIds, fofMap))
        .sort((a, b) => +new Date(a.date_time) - +new Date(b.date_time));
    };

    const getPastPlansForUser = (uid: string): PlanWithDetails[] => {
      const friendIds = getFriendIds(userId);
      const fofMap = getFoFMap(userId);
      const attendedIds = new Set(
        state.attendees.filter((a) => a.user_id === uid).map((a) => a.plan_id)
      );
      const cutoff = Date.now() - 3 * 60 * 60 * 1000;
      const plans = state.plans.filter(
        (p) =>
          (p.creator_id === uid || attendedIds.has(p.id)) &&
          new Date(p.date_time).getTime() < cutoff
      );
      return plans
        .map((p) => hydratePlan(p, friendIds, fofMap))
        .sort((a, b) => +new Date(b.date_time) - +new Date(a.date_time));
    };

    const photosFor = (reviewId: string): ReviewPhoto[] =>
      state.reviewPhotos.filter((p) => p.review_id === reviewId);

    const getReviewsForPlan = (planId: string): ReviewWithDetails[] =>
      state.reviews
        .filter((r) => r.plan_id === planId)
        .map((r) => ({
          ...r,
          user: getProfile(r.user_id)!,
          photos: photosFor(r.id),
        }))
        .filter((r) => !!r.user);

    const getReviewsByUser = (
      uid: string
    ): Array<ReviewWithDetails & { plan: Plan | null }> =>
      state.reviews
        .filter((r) => r.user_id === uid)
        .sort(
          (a, b) =>
            +new Date(b.created_at) - +new Date(a.created_at)
        )
        .map((r) => ({
          ...r,
          user: getProfile(r.user_id)!,
          photos: photosFor(r.id),
          plan: state.plans.find((p) => p.id === r.plan_id) ?? null,
        }));

    const hasUserReviewedPlan = (uid: string, planId: string): boolean =>
      state.reviews.some((r) => r.user_id === uid && r.plan_id === planId);

    const searchProfiles = (q: string): Profile[] => {
      const query = q.trim().toLowerCase();
      if (query.length < 1) return [];
      return state.profiles
        .filter((p) => p.id !== userId)
        .filter(
          (p) =>
            p.username.toLowerCase().includes(query) ||
            p.display_name.toLowerCase().includes(query)
        )
        .slice(0, 10);
    };

    const getNotifications = (): Notification[] =>
      state.notifications
        .filter((n) => n.user_id === userId)
        .slice()
        .sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));

    const getUnreadCount = (): number =>
      state.notifications.filter((n) => n.user_id === userId && !n.read).length;

    // -----------------------------------------------------------------------
    // Actions
    // -----------------------------------------------------------------------

    const createPlan = (input: PlanInput): string => {
      const planId = makeId("plan");
      const now = new Date().toISOString();
      const friendIds = getFriendIds(userId);
      setState((prev) => ({
        ...prev,
        plans: [
          ...prev.plans,
          {
            id: planId,
            creator_id: prev.currentUserId,
            title: input.title,
            description: input.description,
            emoji: input.emoji,
            location: input.location,
            date_time: input.date_time,
            capacity: input.capacity,
            visibility: input.visibility,
            created_at: now,
            updated_at: now,
          },
        ],
        attendees: [
          ...prev.attendees,
          { plan_id: planId, user_id: prev.currentUserId, joined_at: now },
        ],
        notifications: [
          ...prev.notifications,
          ...friendIds.map<Notification>((fid) => ({
            id: makeId("n"),
            user_id: fid,
            type: "friend_new_plan",
            title: `${currentUser.display_name.split(" ")[0]} just posted a plan`,
            body: input.title,
            reference_id: planId,
            read: false,
            created_at: now,
          })),
        ],
      }));
      return planId;
    };

    const cancelPlan = (planId: string): void => {
      setState((prev) => ({
        ...prev,
        plans: prev.plans.filter((p) => p.id !== planId),
        attendees: prev.attendees.filter((a) => a.plan_id !== planId),
        reviews: prev.reviews.filter((r) => r.plan_id !== planId),
      }));
    };

    const joinPlan = (planId: string): void => {
      const now = new Date().toISOString();
      const plan = state.plans.find((p) => p.id === planId);
      const alreadyIn = state.attendees.some(
        (a) => a.plan_id === planId && a.user_id === userId
      );
      if (alreadyIn) return;
      setState((prev) => {
        const next: StoreState = {
          ...prev,
          attendees: [
            ...prev.attendees,
            { plan_id: planId, user_id: prev.currentUserId, joined_at: now },
          ],
        };
        if (plan && plan.creator_id !== prev.currentUserId) {
          next.notifications = [
            ...prev.notifications,
            {
              id: makeId("n"),
              user_id: plan.creator_id,
              type: "plan_joined",
              title: `${currentUser.display_name} joined your plan`,
              body: plan.title,
              reference_id: planId,
              read: false,
              created_at: now,
            },
          ];
        }
        return next;
      });
    };

    const leavePlan = (planId: string): void => {
      setState((prev) => ({
        ...prev,
        attendees: prev.attendees.filter(
          (a) => !(a.plan_id === planId && a.user_id === prev.currentUserId)
        ),
      }));
    };

    const createReview = (planId: string, input: ReviewInput): void => {
      const reviewId = makeId("r");
      const now = new Date().toISOString();
      setState((prev) => {
        const existing = prev.reviews.find(
          (r) => r.plan_id === planId && r.user_id === prev.currentUserId
        );
        const filteredReviews = existing
          ? prev.reviews.filter((r) => r.id !== existing.id)
          : prev.reviews;
        const filteredPhotos = existing
          ? prev.reviewPhotos.filter((p) => p.review_id !== existing.id)
          : prev.reviewPhotos;
        return {
          ...prev,
          reviews: [
            ...filteredReviews,
            {
              id: reviewId,
              plan_id: planId,
              user_id: prev.currentUserId,
              content: input.content,
              rating: input.rating,
              created_at: now,
            },
          ],
          reviewPhotos: [
            ...filteredPhotos,
            ...input.photoUrls.map((url) => ({
              id: makeId("rp"),
              review_id: reviewId,
              photo_url: url,
              caption: null,
              created_at: now,
            })),
          ],
        };
      });
    };

    const sendFriendRequest = (targetId: string): void => {
      if (targetId === userId) return;
      const [a, b] = pairKey(userId, targetId);
      const now = new Date().toISOString();
      setState((prev) => {
        const existing = prev.friendships.find(
          (f) => f.user_a === a && f.user_b === b
        );
        if (existing) return prev;
        return {
          ...prev,
          friendships: [
            ...prev.friendships,
            {
              user_a: a,
              user_b: b,
              status: "pending",
              requested_by: prev.currentUserId,
              created_at: now,
              updated_at: now,
            },
          ],
          notifications: [
            ...prev.notifications,
            {
              id: makeId("n"),
              user_id: targetId,
              type: "friend_request",
              title: `${currentUser.display_name} sent you a friend request`,
              body: null,
              reference_id: prev.currentUserId,
              read: false,
              created_at: now,
            },
          ],
        };
      });
    };

    const respondToFriendRequest = (
      requesterId: string,
      accept: boolean
    ): void => {
      const [a, b] = pairKey(userId, requesterId);
      const now = new Date().toISOString();
      setState((prev) => {
        const f = prev.friendships.find((x) => x.user_a === a && x.user_b === b);
        if (!f) return prev;
        const updated: Friendship = {
          ...f,
          status: accept ? "accepted" : "declined",
          updated_at: now,
        };
        const extraNotif: Notification[] = accept
          ? [
              {
                id: makeId("n"),
                user_id: requesterId,
                type: "friend_accepted",
                title: `${currentUser.display_name} accepted your friend request`,
                body: null,
                reference_id: prev.currentUserId,
                read: false,
                created_at: now,
              },
            ]
          : [];
        return {
          ...prev,
          friendships: prev.friendships.map((x) =>
            x.user_a === a && x.user_b === b ? updated : x
          ),
          notifications: [...prev.notifications, ...extraNotif],
        };
      });
    };

    const removeFriend = (friendId: string): void => {
      const [a, b] = pairKey(userId, friendId);
      setState((prev) => ({
        ...prev,
        friendships: prev.friendships.filter(
          (f) => !(f.user_a === a && f.user_b === b)
        ),
      }));
    };

    const updateProfile: StoreAPI["updateProfile"] = (updates) => {
      if (updates.username) {
        const clash = state.profiles.find(
          (p) => p.username === updates.username && p.id !== userId
        );
        if (clash) return { ok: false, error: "Username already taken" };
      }
      setState((prev) => ({
        ...prev,
        profiles: prev.profiles.map((p) =>
          p.id === prev.currentUserId
            ? { ...p, ...updates, updated_at: new Date().toISOString() }
            : p
        ),
      }));
      return { ok: true };
    };

    const markNotificationRead = (id: string): void => {
      setState((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) =>
          n.id === id ? { ...n, read: true } : n
        ),
      }));
    };

    const markAllNotificationsRead = (): void => {
      setState((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) =>
          n.user_id === prev.currentUserId ? { ...n, read: true } : n
        ),
      }));
    };

    const setCurrentUser = (uid: string): void => {
      setState((prev) => ({ ...prev, currentUserId: uid }));
    };

    return {
      currentUser,
      getProfile,
      getProfileByUsername,
      searchProfiles,
      getFriendIds,
      getFriends,
      getPendingRequests,
      getRelationship,
      getMutualFriendCount,
      getFoFMap,
      getFeedPlans,
      getPlanWithDetails,
      getUpcomingPlansForUser,
      getPastPlansForUser,
      getReviewsForPlan,
      getReviewsByUser,
      hasUserReviewedPlan,
      getNotifications,
      getUnreadCount,
      createPlan,
      cancelPlan,
      joinPlan,
      leavePlan,
      createReview,
      sendFriendRequest,
      respondToFriendRequest,
      removeFriend,
      updateProfile,
      markNotificationRead,
      markAllNotificationsRead,
      setCurrentUser,
    };
  }, [state]);

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreAPI {
  const s = useContext(StoreContext);
  if (!s) throw new Error("useStore must be used within StoreProvider");
  return s;
}
