import type { EventType, Plumbus, HistoryEvent } from "./types";
import {
  DINGLEBOB_CREATED,
  SMOOTHED,
  SHLEEM_APPLIED,
  GRUMBO_SHAVED,
  PLUMBUS_READY,
  ERROR_SHLEEM_MISSING,
} from "./types";

const steps: EventType[] = [
  SMOOTHED,
  SHLEEM_APPLIED,
  GRUMBO_SHAVED,
  PLUMBUS_READY,
];
const SHLEEM_FAILURE_PROB = 0.3;

const plumbuses = new Map<string, Plumbus>();
const timeline = new Map<string, HistoryEvent[]>();

const pushEvent = (id: string, ev: HistoryEvent) => {
  timeline.get(id)!.push(ev);
};

export const createPlumbus = () => {
  const id = crypto.randomUUID();
  const obj: Plumbus = { id, failed: false, stepIndex: 0 };
  plumbuses.set(id, obj);
  timeline.set(id, [{ type: DINGLEBOB_CREATED, at: Date.now() }]);
  return { id };
};

type AdvanceSuccess = { ok: true; event: HistoryEvent };
type AdvanceError = { ok: false; status: StatusCode; message: string };
type AdvanceResult = AdvanceSuccess | AdvanceError;

export const getHistory = (id: string) => timeline.get(id) ?? null;
export const exists = (id: string) => plumbuses.has(id);

export const advance = (
  id: string,
  rng: () => number = Math.random
): AdvanceResult => {
  const obj = plumbuses.get(id);
  if (!obj)
    return {
      ok: false,
      status: 404,
      message: "Эй, Морти, такого плюмбуса нет ни в одной вселенной!",
    };
  if (obj.failed)
    return {
      ok: false,
      status: 409,
      message:
        "Плюмбус запорот — трогать его опаснее, чем протаскивать семена через таможню!",
    };

  const currentStep = steps[obj.stepIndex];
  if (!currentStep)
    return {
      ok: false,
      status: 200,
      message: "Всё, Морти! Плюмбус готов и блестит, как мистер жопосранчяик.",
    };

  if (currentStep === SHLEEM_APPLIED && rng() < SHLEEM_FAILURE_PROB) {
    obj.failed = true;
    const ev: HistoryEvent = {
      type: ERROR_SHLEEM_MISSING,
      at: Date.now(),
      details: "Джерри, ты идиот! Опять Шлима не хватило — шлимометр на нуле.",
    };
    pushEvent(id, ev);
    return { ok: false, status: 409, message: ev.details! };
  }

  const ev: HistoryEvent = { type: currentStep, at: Date.now() };
  pushEvent(id, ev);
  if (currentStep !== PLUMBUS_READY) obj.stepIndex += 1;
  return { ok: true, event: ev };
};
import type { StatusCode } from "hono/utils/http-status";
