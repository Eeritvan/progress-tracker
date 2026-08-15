import type { UUID } from "node:crypto";

export interface Tracker {
  id: UUID;
  title: string;
  description: string;
  completedDays: any[];
}
