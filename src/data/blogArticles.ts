export type BlogArticle = {
    id: string;
    slug: string; //What is slug
    title: string; 
    excerpt: string;
    category: string;
    readingTime: number;
    featured: boolean;
    content: string[];
};

export const BLOG_ARTICLES: BlogArticle[] = [
    {
        id: "articles-001",
        slug: "why-neil-armstrong",
        title: "Why Neil Armstrong",
        excerpt: "Beyong the first steps on the Moon, the story of Neil ARmstrong is one of discipline, engineering and an extraordinary era of exploration.",
        category: "Documentary",
        readingTime: 8,
        featured: true,
        content: [
            "On July 20, 1969, a human being stepped onto another world for the first time. The moment became one of the defining events of the twentieth century.",
      "But the story of Neil Armstrong is about much more than a single historic moment. It is also a story about engineering, preparation, risk and the people who made the Apollo programme possible.",
      "Armstrong's journey reminds us that extraordinary achievements are rarely the work of one extraordinary moment. They are built through years of learning, discipline and collaboration."
        ]
    },
    {
        id: "article-002",
        slug: "the-swiss-heroin-experiment",
        title: "The Swiss Heroin Experiment",
        excerpt:
          "How Switzerland changed its approach to drug policy, and what its four-pillar model reveals about public health and harm reduction.",
        category: "Documentary",
        readingTime: 10,
        featured: false,
        content: [
          "In the late twentieth century, Switzerland faced a serious public health crisis involving heroin use, open drug scenes and rising HIV infections.",
          "Rather than relying exclusively on punishment, the country developed a broader approach that combined prevention, treatment, harm reduction and enforcement.",
          "The Swiss experience became an important case study in how public policy can respond to complex social and health challenges."
        ]
      }
    ];
