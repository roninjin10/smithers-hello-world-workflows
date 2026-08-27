# Smithers Flows migration

The legacy `createSmithers` JSX workflow is now an Effect-based `Flow`. The
greeting is a separately registered deterministic `Action`, so the plan is
inspectable and a durable host can replay it without invoking a model.

The local `@smthrs/*` paths point at `/Users/williamcory/flows/flows` because
the Effect-based packages are not published yet. Repoint those paths when the
packages move.
