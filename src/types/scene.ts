export type SceneId =
  | "intro"
  | "solar-system"
  | "beauty-lab"
  | "salon"
  | "gallery"
  | "team"
  | "booking";

export interface SceneMetadata {
  id: SceneId;
  order: number;
  title: string;
  subtitle: string;
  slug: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
}

export type PerformanceTier = "high" | "medium" | "low";
