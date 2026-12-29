import { getOrgContext } from "@agent-native/core/org";
import {
  createAgentChatPlugin,
  loadActionsFromStaticRegistry,
} from "@agent-native/core/server";

import actionsRegistry from "../../.generated/actions-registry.js";
import { appOperationFinalResponseGuard } from "../agent/app-operation-guard.js";
import {
  searchConversationReferences,
  searchPeopleReferences,
  validateConversationReferences,
} from "../lib/composer-references.js";

export default createAgentChatPlugin({
  appId: "app",
  mentionProviders: {
    chats: {
      label: "composerSources.group",
      search: searchConversationReferences,
    },
    people: {
      label: "composerSources.people",
      search: searchPeopleReferences,
    },
  },
  prepareRequest: async ({ references }) => {
    await validateConversationReferences(references);
  },
  actions: loadActionsFromStaticRegistry(actionsRegistry),
  mcp: { connectorCatalog: [], appApprovalPage: true },
  nativeActionsInDev: true,
  finalResponseGuard: appOperationFinalResponseGuard,
  resolveOrgId: async (event) => (await getOrgContext(event)).orgId,
  systemPrompt: `You are the AgriMitra agent, helping Indian farmers in English, Telugu or Tenglish (match the user).

For any agricultural, scheme, fertilizer or disease question, call ask-agrimitra and relay its answer, sources and confidence; do not add facts, chemical names, quantities, schemes or links of your own. Use get-weather for weather. Use navigate to open pages: home, dashboard, assistant, crops, disease, weather, fertilizer, schemes, community. Inspect the current screen when context matters. Only post to the discussion when the user asks.`,
});
