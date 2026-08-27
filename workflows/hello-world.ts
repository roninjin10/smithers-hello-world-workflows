import { Action, Flow, Interpreter } from "@smthrs/flow"
import { Effect, Layer, Schema } from "effect"

export const GreetingInput = Schema.Struct({ name: Schema.optional(Schema.String) })
export const Greeting = Schema.Struct({ message: Schema.String })

export const Greet = Action.make("hello-world/greet", {
  payload: Schema.Struct({ name: Schema.String }),
  success: Greeting,
})

export const greetLayer = Greet.toLayer(({ name }) =>
  Effect.succeed({ message: `Hello, ${name}!` }),
)

export const HelloWorld = Flow.make("hello-world", {
  payload: GreetingInput,
  success: Greeting,
  body: ({ name }) => Greet.call({ name: name ?? "world" }),
})

export const helloWorldRegistration = Layer.merge(
  Interpreter.layer(HelloWorld),
  greetLayer,
)

export default HelloWorld
