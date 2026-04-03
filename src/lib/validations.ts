import { z } from "zod";

const MAX_NAME = 200;
const MAX_ADDRESS = 500;
const MAX_PHONE = 30;
const MAX_URL = 2048;
const MAX_SEARCH = 200;

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const safeUrl = z
  .string()
  .max(MAX_URL)
  .refine((val) => /^https?:\/\//i.test(val), {
    message: "Must be a valid HTTP/HTTPS URL",
  });

// ── Restaurant ──────────────────────────────────────────────

export const createRestaurantSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(MAX_NAME),
  address: z.string().trim().min(1, "Address is required").max(MAX_ADDRESS),
  division: z
    .string()
    .trim()
    .min(1, "Division is required")
    .max(50)
    .regex(/^[a-z_-]+$/, "Invalid division"),
  district: z
    .string()
    .trim()
    .min(1, "District is required")
    .max(50)
    .regex(/^[a-z_-]+$/, "Invalid district"),
  upazila: z
    .string()
    .trim()
    .max(50)
    .regex(/^[a-z_-]*$/, "Invalid upazila")
    .optional()
    .or(z.literal("")),
  phone: z.string().trim().max(MAX_PHONE).optional().or(z.literal("")),
  imageUrl: safeUrl.optional().or(z.literal("")),
  mapUrl: safeUrl.optional().or(z.literal("")),
  addedByName: z.string().trim().max(MAX_NAME).optional().or(z.literal("")),
});

export type CreateRestaurantInput = z.infer<typeof createRestaurantSchema>;

// ── User Profile ────────────────────────────────────────────

export const updateUserProfileSchema = z.object({
  firstName: z.string().trim().max(100).optional().or(z.literal("")),
  lastName: z.string().trim().max(100).optional().or(z.literal("")),
  phone: z.string().trim().max(MAX_PHONE).optional().or(z.literal("")),
  email: z
    .string()
    .trim()
    .max(254)
    .email("Invalid email address")
    .optional()
    .or(z.literal("")),
  imageUrl: safeUrl.optional().or(z.literal("")),
});

export type UpdateUserProfileInput = z.infer<typeof updateUserProfileSchema>;

// ── Search / Query ──────────────────────────────────────────

export const restaurantQuerySchema = z.object({
  search: z.string().max(MAX_SEARCH).optional().default(""),
  division: z.string().max(50).optional().default(""),
  district: z.string().max(50).optional().default(""),
  upazila: z.string().max(50).optional().default(""),
  page: z.coerce.number().int().min(1).max(1000).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(12),
});

export { escapeRegex };
