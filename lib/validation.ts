import { z } from "zod"

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50, "Name must be less than 50 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || /^\+?[\d\s\-$$$$]+$/.test(val), {
      message: "Please enter a valid phone number",
    }),
  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters")
    .max(100, "Subject must be less than 100 characters"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
  preferredContact: z.enum(["email", "phone"], {
    required_error: "Please select a preferred contact method",
  }),
})

export const eventRegistrationSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(30, "First name must be less than 30 characters"),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(30, "Last name must be less than 30 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^\+?[\d\s\-$$$$]+$/, "Please enter a valid phone number"),
  company: z.string().optional(),
  jobTitle: z.string().optional(),
  dietaryRestrictions: z.string().optional(),
  specialRequests: z.string().max(500, "Special requests must be less than 500 characters").optional(),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
  marketingConsent: z.boolean().optional(),
  ticketQuantity: z.number().min(1, "Must select at least 1 ticket").max(10, "Maximum 10 tickets per registration"),
})

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(30, "First name must be less than 30 characters"),
  interests: z.array(z.string()).min(1, "Please select at least one interest"),
  frequency: z.enum(["daily", "weekly", "monthly"], {
    required_error: "Please select email frequency",
  }),
})

export type ContactFormData = z.infer<typeof contactFormSchema>
export type EventRegistrationData = z.infer<typeof eventRegistrationSchema>
export type NewsletterData = z.infer<typeof newsletterSchema>
