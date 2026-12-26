import { z } from 'zod'
import { defineCollection, defineConfig } from 'v0-cms/config'

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Profile',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string(),
        role: z.string(),
        location: z.string(),
        intro: z.string(),
        aboutLead: z.string(),
        aboutDetail: z.string(),
        availability: z.string(),
        email: z.string().email(),
        gmail: z.string().email().optional(),
        website: z.string().url(),
        github: z.string().url(),
        linkedin: z.string().url(),
        youtube: z.string().url(),
        resume: z.string(),
        frontendSkills: z.array(z.string()),
        productSkills: z.array(z.string()),
        supportingSkills: z.array(z.string()),
        securityInterests: z.array(z.string()),
      }),
    }),
    projects: defineCollection({
      label: 'Projects',
      body: false,
      schema: z.object({
        title: z.string(),
        description: z.string(),
        category: z.enum(['Frontend', 'AI / ML']),
        repository: z.string().url(),
        featured: z.boolean().default(true),
        order: z.number().default(0),
        visual: z.enum(['rescue', 'minds', 'signal']),
      }),
    }),
    experience: defineCollection({
      label: 'Experience',
      body: false,
      schema: z.object({
        title: z.string(),
        period: z.string(),
        order: z.number(),
      }),
    }),
    certifications: defineCollection({
      label: 'Certifications',
      body: false,
      schema: z.object({
        title: z.string(),
        order: z.number(),
        url: z.string().url().optional(),
      }),
    }),
  },
})
