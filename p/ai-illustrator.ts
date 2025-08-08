import type { StoryData } from "~/types";

export const aiIllustratorStory: StoryData = {
  title: "The AI Illustrator",
  scenes: [
    {
      key: "digital-art-hero",
      pin: true,
      steps: [
        {
          id: "ai-hero-image",
          view: {
            component: "HeroImage",
            props: {
              src: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=800&fit=crop",
              alt: "AI generated art",
              width: "100vw",
              height: "100vh",
              fit: "cover",
            },
          },
        },
        {
          id: "ai-title",
          view: {
            component: "ArticleCopy",
            props: {
              title: "The AI Illustrator",
              subtitle: "When Machines Create Art",
              byline: "By Tech Innovation Team",
              date: "2024-02-20",
              align: "center",
              textColor: "white",
              fontSize: "2xl",
            },
          },
        },
      ],
    },
    {
      key: "ai-process",
      steps: [
        {
          id: "process-explanation",
          view: {
            component: "ArticleCopy",
            props: {
              content: `<p>Artificial Intelligence has revolutionized the creative process, enabling new forms of artistic expression that were previously impossible.</p>
                       <p>Through machine learning algorithms and neural networks, AI systems can now generate stunning visual artwork that challenges our understanding of creativity itself.</p>`,
              maxWidth: "800px",
              align: "center",
              fontSize: "lg",
            },
          },
        },
      ],
    },
  ],
};
