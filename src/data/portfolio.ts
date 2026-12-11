export type PortfolioCategory =
  | "All"
  | "Reels"
  | "Shorts"
  | "YouTube Videos"
  | "Podcasts"
  | "Creative Edits";

export interface NavLink {
  label: string;
  href: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  duration: string;
  imageUrl: string;
  imageAlt: string;
  videoUrl: string;
  description: string;
  notes: string;
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  colSpanClass: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface ProcessStep {
  step: string;
  icon: string;
  title: string;
  description: string;
}

export interface WhyWorkItem {
  icon: string;
  title: string;
  description: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Reels",
  "Shorts",
  "YouTube Videos",
  "Podcasts",
  "Creative Edits",
];

/**
 * Replace `imageUrl` and `videoUrl` with your own files inside `public/images/` and `public/videos/`.
 */
export const PROJECTS: PortfolioProject[] = [
  {
    id: "challenge video",
    title: "Rich Experiences – YouTube Video Edit",
    category: "YouTube Videos",
    duration: "15:04",
    imageUrl: "/images/maxresdefault.jpg",
    imageAlt: "Founder documentary interview in architectural studio",
    videoUrl: "/videos/vidssave.com I Tried India’s Richest Experiences 😨 720P.mp4",
    description:
      "An engaging YouTube video edit featuring a creator exploring and experiencing luxurious, rich-people activities.Focused on smooth transitions, dynamic cuts, engaging pacing, sound effects, and storytelling to keep viewers entertained and hooked throughout the video.",
    notes: "Pacing & Retention Cut • Custom Foley & Room Tone • Filmic Rec.709 Grade",
  },
     {
    id: "architecting-minimalist-spaces",
    title: "Architecting Minimalist Spaces",
    category: "Reels",
    duration: "00:54",
    imageUrl: "/images/Screenshot 2026-12-11 122912.png",
    imageAlt: "Editorial lifestyle brand shoot in minimalist architectural loft",
    videoUrl: "/videos/WhatsApp Video 2026-12-11 at 12.19.12 PM.mp4",
    description:
      "Editorial Instagram Reel combining crisp kinetic typography, beat-matched B-roll, and warm lifestyle grading.",
    notes: "Kinetic Subtitles • Beat-Matched Cut • Social Aspect Optimization",
  },
  {
    id: "stride-campaign-hook",
    title: "Stride Campaign — 45s Hook Cut",
    category: "Shorts",
    duration: "00:45",
    imageUrl: "/images/Screenshot 2026-12-10 190612.png",
    imageAlt: "Runner sprinting through concrete tunnel at dusk",
    videoUrl: "/videos/my edit 6.mp4",
    description:
      "High-energy YouTube Short engineered for immediate 3-second hook retention, punchy sound risers, and seamless loop.",
    notes: "3-Second Hook Design • Motion Graphics • Seamless Loop Ending",
  },
  {
    id: "visual-essay-rhythm",
    title: "Turning Chocolate Into an iPhone 🍫📱",
    category: "YouTube Videos",
    duration: "10:52",
    imageUrl: "/images/Screenshot 2026-12-10 185748.png",
    imageAlt: "Filmmaker desk with cinema lens and storyboard sketches",
    videoUrl: "/videos/vidssave.com Turning Chocolate to iphone in 7 Hours😨 720P.mp4",
    description:
      "An entertaining transformation video featuring creative editing, smooth transitions, engaging sound effects, and eye-catching visuals to make the concept more exciting.",
    notes: "Essay Structure • Bespoke Motion Graphics • Balanced Dialogue Mix",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "youtube-editing",
    icon: "smart_display",
    title: "YouTube Video Editing",
    subtitle: "Retention-first long-form storytelling",
    description:
      "Structured pacing, clean B-roll layering, and dynamic audio mixing designed to hold viewer attention from hook to outro.",
    colSpanClass: "md:col-span-2",
  },
  {
    id: "reels-shorts",
    icon: "smartphone",
    title: "Instagram Reels & YouTube Shorts",
    subtitle: "Vertical edits built for scroll-stopping impact",
    description:
      "Sharp 3-second hooks, tasteful kinetic captions, and rhythmic cuts that turn short-form clips into shareable brand moments.",
    colSpanClass: "md:col-span-2",
  },
  {
    id: "podcast-editing",
    icon: "podcasts",
    title: "Podcast Editing",
    subtitle: "Multi-cam episodes & viral micro-clips",
    description:
      "Seamless multi-camera switching, broadcast-level dialogue cleanup, cold-open teasers, and social clip packages per episode.",
    colSpanClass: "md:col-span-2",
  },
  {
    id: "cinematic-editing",
    icon: "movie_filter",
    title: "Cinematic Video Editing",
    subtitle: "Brand films, documentaries & commercials",
    description:
      "Emotional narrative arcs, deliberate shot selection, filmic color grading, and atmospheric pacing for flagship brand stories.",
    colSpanClass: "md:col-span-3",
  },
  {
    id: "sound-motion",
    icon: "graphic_eq",
    title: "Sound Design & Motion Graphics",
    subtitle: "Tactile audio & clean visual systems",
    description:
      "Layered foley, risers, and subtle transitions paired with bespoke lower-thirds, UI callouts, and brand-consistent title cards.",
    colSpanClass: "md:col-span-3",
  },
];

export const ABOUT_METRICS: MetricItem[] = [
  { value: "70+", label: "Projects Delivered" },
  { value: "20M+", label: "Client Video Views" },
  { value: "24h", label: "Communication SLA" },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "STEP 01",
    icon: "lightbulb",
    title: "Understanding Your Vision",
    description:
      "We align on your audience, references, tone, and publishing goals before a single frame is cut.",
  },
  {
    step: "STEP 02",
    icon: "view_timeline",
    title: "Planning & Storytelling",
    description:
      "Raw footage is logged, structured into a clear narrative arc, and mapped with pacing beats and music direction.",
  },
  {
    step: "STEP 03",
    icon: "tune",
    title: "Editing & Refinement",
    description:
      "Precision assembly, motion graphics, sound design, and color grading—followed by timecoded review rounds.",
  },
  {
    step: "STEP 04",
    icon: "verified",
    title: "Final Delivery",
    description:
      "Exported in platform-optimized 4K masters and social aspect ratios, ready for immediate upload.",
  },
];

export const WHY_WORK_ITEMS: WhyWorkItem[] = [
  {
    icon: "auto_stories",
    title: "Creative Storytelling",
    description:
      "Every cut serves the narrative—shaping raw footage into a clear, memorable arc.",
  },
  {
    icon: "speed",
    title: "Engaging Pacing",
    description:
      "Balanced rhythm that keeps viewers hooked without overwhelming the message.",
  },
  {
    icon: "center_focus_strong",
    title: "Attention to Detail",
    description:
      "Frame-accurate audio sync, balanced color, and clean typography on every screen.",
  },
  {
    icon: "workspace_premium",
    title: "Quality-Focused Editing",
    description:
      "Consistent, broadcast-ready polish across YouTube, Reels, Shorts, and brand campaigns.",
  },
  {
    icon: "forum",
    title: "Reliable Communication",
    description:
      "Clear milestones, fast updates, and dependable turnaround you can build a schedule around.",
  },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com", external: true },
  { label: "YouTube", href: "https://youtube.com", external: true },
  { label: "LinkedIn", href: "https://linkedin.com", external: true },
  { label: "Behance", href: "https://behance.net", external: true },
];

export const CONTACT_INFO = {
  email: "faizylazy786@gmail.com",
  whatsappUrl: "https://wa.me/9818897930",
};
