import { NodeCrypto } from "@effect/platform-node"
import { FlowEngine } from "@smthrs/engine"
import { Action, Graph } from "@smthrs/flow"
import { Effect, Layer } from "effect"
import { describe, expect, it } from "vitest"

import { HelloWorld, helloWorldRegistration } from "../workflows/hello-world.ts"

const host = helloWorldRegistration.pipe(
  Layer.provideMerge(Action.layerImplementations),
  Layer.provideMerge(FlowEngine.layerMemory),
  Layer.provideMerge(NodeCrypto.layer),
) as unknown as Layer.Layer<never>

describe("hello-world flow", () => {
  it("plans the durable greeting action", () => {
    const actions = Graph.nodes(Graph.build(HelloWorld, { name: "Ada" }))
      .filter((node) => node.ast._tag === "ActionCall")
      .map((node) => (node.ast as { action: string }).action)
    expect(actions).toEqual(["hello-world/greet"])
  })

  it("executes the named and default greetings", async () => {
    const execute = (name: string | undefined, executionId: string) =>
      Effect.runPromise(
        HelloWorld.execute(name === undefined ? {} : { name }, { executionId }).pipe(
          Effect.orDie,
          Effect.provide(host),
        ) as Effect.Effect<{ message: string }, never, never>,
      )

    await expect(execute("Ada", "hello-ada")).resolves.toEqual({ message: "Hello, Ada!" })
    await expect(execute(undefined, "hello-world")).resolves.toEqual({ message: "Hello, world!" })
  })
})
