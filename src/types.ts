export const DINGLEBOB_CREATED = "dinglebob_created";
export const SMOOTHED = "smoothed";
export const SHLEEM_APPLIED = "shleem_applied";
export const GRUMBO_SHAVED = "grumbo_shaved";
export const PLUMBUS_READY = "plumbus_ready";
export const ERROR_SHLEEM_MISSING = "error_shleem_missing";

export type EventType =
  | typeof DINGLEBOB_CREATED
  | typeof SMOOTHED
  | typeof SHLEEM_APPLIED
  | typeof GRUMBO_SHAVED
  | typeof PLUMBUS_READY
  | typeof ERROR_SHLEEM_MISSING;

export type HistoryEvent = {
  type: EventType;
  at: number;
  details?: string;
};

export type Plumbus = {
  id: string;
  failed: boolean;
  stepIndex: number;
};
