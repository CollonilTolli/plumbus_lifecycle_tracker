import { describe, it, expect } from "bun:test";
import { createPlumbus, getHistory, advance } from "../src/plumbus";
import {
  SMOOTHED,
  SHLEEM_APPLIED,
  GRUMBO_SHAVED,
  PLUMBUS_READY,
  DINGLEBOB_CREATED,
  ERROR_SHLEEM_MISSING,
} from "../src/types";

describe("Плумбусы должны быть протестированы!", () => {
  it("создание: добавляет dinglebob_created — базовая межвселенская химия, Морти!", () => {
    const { id } = createPlumbus();
    const h = getHistory(id)!;
    expect(h[0].type).toBe(DINGLEBOB_CREATED);
  });

  it("rng=1: всё идёт гладко — шлифуем, шлимим, бреем, готовим!", () => {
    const { id } = createPlumbus();
    const rng = () => 1;
    expect(advance(id, rng).ok).toBeTrue();
    expect(getHistory(id)![getHistory(id)!.length - 1]!.type).toBe(SMOOTHED);
    expect(advance(id, rng).ok).toBeTrue();
    expect(getHistory(id)![getHistory(id)!.length - 1]!.type).toBe(
      SHLEEM_APPLIED
    );
    expect(advance(id, rng).ok).toBeTrue();
    expect(getHistory(id)![getHistory(id)!.length - 1]!.type).toBe(
      GRUMBO_SHAVED
    );
    expect(advance(id, rng).ok).toBeTrue();
    expect(getHistory(id)![getHistory(id)!.length - 1]!.type).toBe(
      PLUMBUS_READY
    );
  });

  it("Шлим закончился: фиксируем косяк Джерри и тормозим процесс", () => {
    const { id } = createPlumbus();
    const rngOk = () => 1;
    const rngBad = () => 0;
    advance(id, rngOk);
    const res = advance(id, rngBad);
    expect(res.ok).toBeFalse();
    expect(getHistory(id)![getHistory(id)!.length - 1]!.type).toBe(
      ERROR_SHLEEM_MISSING
    );
    const again = advance(id, rngOk);
    expect(again.ok).toBeFalse();
  });
});
