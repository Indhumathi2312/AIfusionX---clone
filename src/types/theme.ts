export interface ThemeInvertColors {
  link: string;
  heading: string;
  subtitle: string;
}

export interface ThemeItem {
  slug: string;
  name: string;
  demoUrl: string;
  initialDemoUrl?: string;
  buyUrl: string;
  buyDirectUrl?: string;
  image: string;
  subtitle: string;
  tags: string[];
  backgroundColor: string;
  invertColors: ThemeInvertColors;
}

export type TrackEventType =
  | "open_theme_list"
  | "change_active_theme"
  | "click_buy_button"
  | "remove_frame_clicked";

export interface TrackEventPayload {
  event: TrackEventType;
  data: Record<string, string | number | boolean>;
}
