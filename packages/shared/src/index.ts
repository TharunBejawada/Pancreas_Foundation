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
export const PASSWORD_RULES = [
  { label: "At least 12 characters", message: "Use at least 12 characters.", test: (value: string) => value.length >= 12 },
  { label: "A lower-case letter", message: "Include a lower-case letter.", test: (value: string) => /[a-z]/.test(value) },
  { label: "An upper-case letter", message: "Include an upper-case letter.", test: (value: string) => /[A-Z]/.test(value) },
  { label: "A number", message: "Include a number.", test: (value: string) => /[0-9]/.test(value) },
  { label: "A symbol", message: "Include a symbol.", test: (value: string) => /[^A-Za-z0-9\s]/.test(value) },
] as const;

export const passwordSchema = PASSWORD_RULES.reduce(
  (schema, rule) => schema.refine(rule.test, rule.message),
  z.string().max(128),
);

const emailSchema = z.string().trim().toLowerCase().max(200).email("Please enter a valid email address.");

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password.").max(128),
  remember: z.boolean().default(false),
});

export const newPasswordSchema = z.object({
  email: emailSchema,
  session: z.string().min(1).max(4096),
  password: passwordSchema,
  remember: z.boolean().default(false),
});

export const createAdminSchema = z.object({ email: emailSchema });

export const adminActionSchema = z.object({ action: z.enum(["disable", "enable", "reset-password"]) });
export * from "./content";
