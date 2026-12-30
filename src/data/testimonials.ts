export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  company: string
  stars: 5 | 4
}

// Only real quotes, from people who agreed to be quoted, belong here. The
// earlier placeholder quotes were removed. Every section that shows
// testimonials stays hidden while this list is empty.
export const testimonials: Testimonial[] = []

export const approvedTestimonials = testimonials
