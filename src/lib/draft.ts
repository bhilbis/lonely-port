/**
 * Facts still to be confirmed are written as { todo: "..." } in the content
 * files. They show as a highlighted [ISI] mark in development and on preview
 * deployments, and are left out completely on the live site.
 */
export interface Todo {
  todo: string;
}

export const isTodo = (v: unknown): v is Todo =>
  typeof v === "object" && v !== null && "todo" in v;

export const showDrafts = process.env.VERCEL_ENV !== "production";

/** True when the value may be rendered in this environment. */
export const visible = (v: unknown) => showDrafts || !isTodo(v);
