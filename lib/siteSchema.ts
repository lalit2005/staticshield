import { z } from 'zod';

const siteUrl = z
  .string()
  .trim()
  .max(253)
  .transform((value, ctx): string => {
    try {
      const url = new URL(
        /^https?:\/\//i.test(value) ? value : `https://${value}`,
      );
      if (
        /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(url.hostname) &&
        !url.username &&
        !url.password
      ) {
        return new URL(`https://${url.host}`).host;
      }
    } catch {}
    ctx.addIssue({
      code: 'custom',
      message: 'Enter a valid domain, such as acme.com',
    });
    return z.NEVER;
  });

const logoUrl = z
  .string()
  .trim()
  .max(2048)
  .refine((value) => !value || /^https?:\/\/[^\s]+$/i.test(value), {
    message: 'The logo URL should start with https://',
  });

const fields = {
  site_name: z
    .string()
    .trim()
    .min(2, 'Site name should be at least 2 characters long')
    .max(48, 'Site name should be 48 characters at most'),
  site_desc: z
    .string()
    .trim()
    .max(250, 'Description should be 250 characters at most'),
  password: z
    .string()
    .min(8, 'Password should be at least 8 characters long')
    .max(50, 'Password should be 50 characters at most'),
  max_login_duration: z
    .number('Enter a number of days')
    .int('Enter a whole number of days')
    .min(1, 'Login expiration should be at least 1 day')
    .max(365, 'Login expiration should be 365 days at most'),
  cap: z.string().trim().max(48, 'Caption should be 48 characters at most'),
  title: z.string().trim().max(64, 'Title should be 64 characters at most'),
  logo_url: logoUrl,
};

export const newSiteSchema = z.object({
  site_name: fields.site_name,
  site_url: siteUrl,
  site_desc: fields.site_desc.default(''),
  password: fields.password,
  max_login_duration: fields.max_login_duration,
  cap: fields.cap.default(''),
});

export const updateSiteSchema = z
  .object({ ...fields, is_login_blocked: z.boolean() })
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, 'Nothing to update');

export type NewSite = z.input<typeof newSiteSchema>;
export type SiteUpdate = z.input<typeof updateSiteSchema>;

export const firstError = (error: z.ZodError) =>
  error.issues[0]?.message || 'Invalid input';
