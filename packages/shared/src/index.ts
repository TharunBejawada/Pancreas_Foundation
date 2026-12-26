import { z } from "zod";

export const CONTACT_ROLES = ["Patient", "Family or caregiver", "Doctor or nurse", "Volunteer", "Partner or donor"] as const;
export const CONTACT_LANGUAGES = ["English", "తెలుగు (Telugu)", "हिन्दी (Hindi)"] as const;
export const CONTACT_TOPICS = [
  "Questions about a condition or treatment",
  "Help finding a specialist",
  "Second opinion",
  "Joining the support group",
  "Volunteering",
  "Training and CME for doctors",
  "Partnership or donation",
  "Something else",
] as const;

export const contactSchema = z.object({
  role: z.enum(CONTACT_ROLES),
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{8,20}$/, "Please enter a valid phone number."),
  email: z.union([z.literal(""), z.string().trim().max(200).email("Please enter a valid email address.")]),
  language: z.enum(CONTACT_LANGUAGES),
  topic: z.enum(CONTACT_TOPICS),
  message: z.string().trim().min(5, "Please write a short message.").max(2000),
  consent: z.literal(true, { message: "Please agree to be contacted." }),
});

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().max(200).email("Please enter a valid email address."),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const ADMIN_ROLES = ["superadmin", "admin"] as const;
export type AdminRole = (typeof ADMIN_ROLES)[number];

/** Mirrors the Cognito password policy in infra/stack.yml. */
export const passwordSchema = z
  .string()
  .min(12, "Use at least 12 characters.")
  .max(128)
  .regex(/[a-z]/, "Include a lower-case letter.")
  .regex(/[A-Z]/, "Include an upper-case letter.")
  .regex(/[0-9]/, "Include a number.")
  .regex(/[^A-Za-z0-9]/, "Include a symbol.");

const emailSchema = z.string().trim().toLowerCase().max(200).email("Please enter a valid email address.");

export const loginSchema = z.object({ email: emailSchema, password: z.string().min(1, "Enter your password.").max(128) });

export const newPasswordSchema = z.object({
  email: emailSchema,
  session: z.string().min(1).max(4096),
  password: passwordSchema,
});

export const createAdminSchema = z.object({ email: emailSchema });

export const adminActionSchema = z.object({ action: z.enum(["disable", "enable", "reset-password"]) });
