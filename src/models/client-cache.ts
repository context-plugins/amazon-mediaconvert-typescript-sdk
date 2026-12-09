import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise,
 * keep the default value Enabled and control caching in your video distribution set up. For
 * example, use the Cache-Control http header.
 */
export const ClientCache = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type ClientCache = (typeof ClientCache)[keyof typeof ClientCache] | (string & {});

export const clientCacheSchema: EnumSchema<ClientCache> = s.enumOf<ClientCache>(ClientCache);
