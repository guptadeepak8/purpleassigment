import {
  AccentColorOption,
  CreatorProfile,
  FontOption,
  PreviewPost,
  SubscriptionTier,
  UpcomingEvent,
} from "@/types/creator";

export * from "@/types/creator";
export * from "@/lib/validation";

export const EMPTY_CREATOR_PROFILE: CreatorProfile = {
  firstName: "",
  lastName: "",
  username: "",
  avatarUrl: null,
  avatarZoom: 1,
};

export const DEFAULT_EXISTING_PROFILE: CreatorProfile = {
  firstName: "Aanya",
  lastName: "Kapoor",
  username: "aanya",
  avatarUrl: "/images/avatar.png",
  avatarZoom: 1,
};

export const ACCENT_COLORS: AccentColorOption[] = [
  {
    id: "purple",
    label: "Purple",
    hex: "#5B26F8",
    hoverHex: "#4B1DE0",
    eventGradient:
      "linear-gradient(145deg, #6328FA 0%, #3E15A8 52%, #19093D 100%)",
    badgeBg: "rgba(255, 255, 255, 0.16)",
  },
  {
    id: "charcoal",
    label: "Charcoal",
    hex: "#0A0A0C",
    hoverHex: "#242429",
    eventGradient:
      "linear-gradient(145deg, #323238 0%, #1B1B1F 55%, #09090B 100%)",
    badgeBg: "rgba(255, 255, 255, 0.14)",
  },
  {
    id: "orange",
    label: "Orange",
    hex: "#F95700",
    hoverHex: "#DF4E00",
    eventGradient:
      "linear-gradient(145deg, #FF6A1A 0%, #C73F00 55%, #4A1700 100%)",
    badgeBg: "rgba(255, 255, 255, 0.18)",
  },
  {
    id: "red",
    label: "Red",
    hex: "#E11D24",
    hoverHex: "#C6181E",
    eventGradient:
      "linear-gradient(145deg, #F02E35 0%, #A91218 55%, #3E070A 100%)",
    badgeBg: "rgba(255, 255, 255, 0.18)",
  },
];

export const FONT_OPTIONS: FontOption[] = [
  { id: "geist", label: "Geist", className: "font-preview-geist" },
  { id: "figtree", label: "Figtree", className: "font-preview-figtree" },
  { id: "dm-sans", label: "DM Sans", className: "font-preview-dm-sans" },
  { id: "urbanist", label: "Urbanist", className: "font-preview-urbanist" },
];

export const SAMPLE_HIGHLIGHTS = [
  "Yoga",
  "Recipes",
  "Studio",
  "Q&A",
  "Travel",
  "Tips",
];

export const SAMPLE_POSTS: PreviewPost[] = [
  {
    id: "post-1",
    visibility: "public",
    pinned: true,
    timeAgo: "1h ago",
    type: "gallery",
    caption: "Sunday market haul + what's in my studio bag this week",
    extraCount: 3,
  },
  {
    id: "post-2",
    visibility: "members",
    timeAgo: "2h ago",
    type: "text",
    caption:
      "Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students' bodies, rest is a practice not a reward, and the...",
  },
  {
    id: "post-3",
    visibility: "public",
    timeAgo: "5h ago",
    type: "gallery",
    caption: "Studio shoot",
  },
];

export const SAMPLE_UPCOMING_EVENT: UpcomingEvent = {
  id: "evt-1",
  badge: "UPCOMING EVENT",
  title: "Live Q&A: Building a Slow Morning Routine",
  schedule: "Sun, Aug 24 · 7:00 PM",
};

export const SAMPLE_SUBSCRIPTIONS: SubscriptionTier[] = [
  {
    id: "tier-community",
    name: "Community",
    price: "₹199",
    period: "/mo",
    description: "Community posts & Lives",
  },
  {
    id: "tier-inner-circle",
    name: "Inner Circle",
    price: "₹599",
    period: "/mo",
    description: "Everything + 1:1 access",
  },
];
