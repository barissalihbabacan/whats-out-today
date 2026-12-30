import type { Period } from "@/enums/Period";
import type { View } from "@/enums/View";

export type ControlBarProps = {
  readonly period: Period;
  readonly view: View;
  readonly followedCount: number;
  readonly onPeriodChange: (period: Period) => void;
  readonly onViewChange: (view: View) => void;
};
