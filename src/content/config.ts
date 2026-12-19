import { defineCollection, z } from 'astro:content';

const courses = defineCollection({
  type: 'content',
  schema: z.object({
    title_en: z.string(),
    title_hi: z.string(),
    board: z.enum(['UP Board', 'CBSE', 'UP Board & CBSE', 'CUET / BHU Entrance']),
    target_class: z.string(),
    subjects_en: z.string(),
    subjects_hi: z.string(),
    medium_en: z.string(),
    medium_hi: z.string(),
    timings_en: z.string(),
    timings_hi: z.string(),
    fee_en: z.string(),
    fee_hi: z.string(),
    tests_en: z.string(),
    tests_hi: z.string(),
    demo_info_en: z.string().optional(),
    demo_info_hi: z.string().optional(),
    batch_status: z.enum(['Admissions Open', 'Limited Seats', 'Upcoming Batch']).default('Admissions Open'),
    summary_en: z.string(),
    summary_hi: z.string(),
    body_en: z.string(),
    body_hi: z.string(),
    order: z.number().default(1),
    featured: z.boolean().default(true),
  }),
});

const results = defineCollection({
  type: 'content',
  schema: z.object({
    student_name_en: z.string(),
    student_name_hi: z.string(),
    exam_en: z.string(),
    exam_hi: z.string(),
    score_or_rank: z.string(),
    year: z.number(),
    school_or_college_en: z.string().optional(),
    school_or_college_hi: z.string().optional(),
    quote_en: z.string().optional(),
    quote_hi: z.string().optional(),
    photo: z.string().optional(),
    featured: z.boolean().default(true),
    order: z.number().default(1),
  }),
});

const teachers = defineCollection({
  type: 'content',
  schema: z.object({
    name_en: z.string(),
    name_hi: z.string(),
    subject_en: z.string(),
    subject_hi: z.string(),
    qualification_en: z.string().optional(),
    qualification_hi: z.string().optional(),
    experience_en: z.string(),
    experience_hi: z.string(),
    bio_en: z.string(),
    bio_hi: z.string(),
    photo: z.string().optional(),
    order: z.number().default(1),
  }),
});

const notices = defineCollection({
  type: 'content',
  schema: z.object({
    title_en: z.string(),
    title_hi: z.string(),
    category: z.enum(['Admissions', 'Test Schedule', 'Batch Timing', 'Holiday / General']).default('Admissions'),
    published_at: z.coerce.date(),
    summary_en: z.string(),
    summary_hi: z.string(),
    active: z.boolean().default(true),
    pinned: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title_en: z.string(),
    title_hi: z.string(),
    category_en: z.string(),
    category_hi: z.string(),
    published_at: z.coerce.date(),
    read_time_en: z.string().default('4 min read'),
    read_time_hi: z.string().default('4 मिनट'),
    cover_image: z.string().optional(),
    summary_en: z.string(),
    summary_hi: z.string(),
    body_en: z.string(),
    body_hi: z.string(),
  }),
});

export const collections = {
  courses,
  results,
  teachers,
  notices,
  blog,
};
