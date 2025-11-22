import { Hono, Context } from "hono";
import { advance, createPlumbus, getHistory, exists } from "./plumbus";

const app = new Hono();

app.get("/", (c: Context) =>
  c.text("ПРОИЗВОДСТВО ПЛЮМБУСОВ РАБОТАЕТ! Джерри! За работу!")
);

app.get("/create", (c: Context) => {
  const { id } = createPlumbus();
  return c.json({ id });
});

app.get("/process/:id", (c: Context) => {
  const id = c.req.param("id");
  if (!exists(id))
    return c.text(
      "Джерри идиот, но не делает он такой плюмбус! А если бы делал, то накосячил",
      404
    );
  const result = advance(id);
  if (!result.ok) {
    c.status(result.status);
    return c.text(result.message);
  }
  return c.json(result.event);
});

app.get("/history/:id", (c: Context) => {
  const id = c.req.param("id");
  const h = getHistory(id);
  // Если ты читаешь это, значит ты хороший человек, а тестовое сделано не зря :-)
  if (!h)
    return c.text(
      "Слушай, Саммер. ЭТОГО ПЛУМБУСА НЕТ И НИКОГДА НЕ БЫЛО И НИКОГДА НЕ БУДЕТ! ",
      404
    );
  return c.json(h);
});

export default app;

if (import.meta.main) {
  Bun.serve({ fetch: app.fetch, port: Number(process.env.PORT ?? 3000) });
}
