/**
 * Custom Plugin Entry Point
 *
 * This file is where you can define custom actions, providers, and evaluators
 * for your ElizaOS agent. Add your logic here and reference this plugin in
 * your character file.
 *
 * ElizaOS Plugin Docs: https://elizaos.github.io/eliza/docs/core/plugins
 */

import type { Action, ActionResult, Plugin, Memory, IAgentRuntime, State } from "@elizaos/core";

/**
 * Example custom action.
 * Replace this with your own action logic.
 */
const exampleAction: Action = {
  name: "EXAMPLE_ACTION",
  description: "An example action — replace with your own.",
  similes: ["DEMO", "SAMPLE"],
  validate: async (_runtime: IAgentRuntime, message: Memory, _state?: State): Promise<boolean> => {
    if (!message) {
      console.error("[EXAMPLE_ACTION] Validation failed: message is null or undefined");
      return false;
    }
    if (!message.content) {
      console.error("[EXAMPLE_ACTION] Validation failed: message.content is missing");
      return false;
    }
    if (typeof message.content.text !== "string" || message.content.text.trim() === "") {
      console.error("[EXAMPLE_ACTION] Validation failed: message.content.text is empty or not a string");
      return false;
    }
    return true;
  },
  handler: async (_runtime: IAgentRuntime, message: Memory): Promise<ActionResult> => {
    if (!message?.content?.text) {
      console.error("[EXAMPLE_ACTION] Handler received invalid message: missing content.text");
      return {
        success: false,
        error: "Handler received invalid message: missing content.text",
      };
    }

    try {
      console.log("[EXAMPLE_ACTION] Processing message:", message.content.text);
      return { success: true, text: message.content.text };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error("[EXAMPLE_ACTION] Handler failed:", errorMessage);
      return {
        success: false,
        error: `Action execution failed: ${errorMessage}`,
      };
    }
  },
  examples: [],
};

/**
 * Your custom plugin.
 * Add this plugin's name to the `plugins` array in your character file
 * to activate it.
 */
export const customPlugin: Plugin = {
  name: "custom-plugin",
  description: "My custom ElizaOS plugin",
  actions: [exampleAction],
  providers: [],
  evaluators: [],
};

export default customPlugin;
