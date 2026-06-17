export const PROMPT_TEMPLATES = {
  BLOG: [
    { label: "How-to Guide", template: "Write a comprehensive how-to guide about [TOPIC]. Include step-by-step instructions, tips, and common mistakes to avoid." },
    { label: "Listicle", template: "Write a '10 best [TOPIC]' article with detailed explanations for each item." },
    { label: "Opinion Piece", template: "Write a thought leadership article about [TOPIC] with a strong point of view." },
  ],
  EMAIL: [
    { label: "Welcome Email", template: "Write a welcome email for new users of [PRODUCT/SERVICE]. Make them feel excited and guide them to first steps." },
    { label: "Promotional Email", template: "Write a promotional email for [PRODUCT] highlighting the main benefit and a special offer." },
    { label: "Follow-up Email", template: "Write a friendly follow-up email after [CONTEXT]. Keep it short and add value." },
  ],
  CAPTION: [
    { label: "Product Launch", template: "Write a social media caption announcing the launch of [PRODUCT]." },
    { label: "Behind the Scenes", template: "Write a behind-the-scenes caption showing [WHAT'S HAPPENING] at our company." },
    { label: "Motivational", template: "Write an inspiring caption related to [THEME/INDUSTRY]." },
  ],
  PRODUCT: [
    { label: "E-commerce Product", template: "Write a product description for [PRODUCT NAME]. Key features: [FEATURES]. Target customer: [AUDIENCE]." },
    { label: "SaaS Feature", template: "Write a compelling description for the [FEATURE NAME] feature of our software. It helps users [BENEFIT]." },
  ],
};
