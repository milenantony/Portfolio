const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;

export const siteUrl = configuredUrl ? new URL(configuredUrl) : undefined;
export const isDeployPreview = Boolean(process.env.CONTEXT && process.env.CONTEXT !== "production");
