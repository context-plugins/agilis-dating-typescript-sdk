import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * What caused the change: your API key, the MCP server, the Ad Portal, Agilis, or the system (a
 * scheduled start or end).
 */
export const Source = {
  Api: "api",
  Mcp: "mcp",
  AdPortal: "ad_portal",
  Agilis: "agilis",
  System: "system",
} as const;
export type Source = (typeof Source)[keyof typeof Source] | (string & {});

export const sourceSchema: EnumSchema<Source> = s.enumOf<Source>(Source);
