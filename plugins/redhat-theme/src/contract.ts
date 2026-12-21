import { defineFeatureContract } from "openclaw/plugin-sdk/feature-contract";

// Bundling the Control UI requires a feature contract even for a theme.
export const contract = defineFeatureContract({
  pluginId: "redhat-theme",
  operations: {},
  events: {},
});
