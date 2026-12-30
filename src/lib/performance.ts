import type { PerformanceTier } from "@/types";
import { THREE_CONFIG } from "@/config";

export function getDprForTier(tier: PerformanceTier): number {
  switch (tier) {
    case "high":
      return THREE_CONFIG.maxDpr;
    case "medium":
      return 1.5;
    case "low":
      return THREE_CONFIG.minDpr;
  }
}
