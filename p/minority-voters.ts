import type { StoryData } from "~/types";

export const minorityVotersStory: StoryData = {
  title: "Minority Voters: A Changing Landscape",
  scenes: [
    {
      key: "voting-hero",
      pin: true,
      steps: [
        {
          id: "voting-hero-image",
          view: {
            component: "HeroImage",
            props: {
              src: "https://images.unsplash.com/photo-1541872705-1f73c6400ec9?w=1200&h=800&fit=crop",
              alt: "Voting booth",
              width: "100vw",
              height: "100vh",
              fit: "cover",
              overlay: true,
            },
          },
        },
        {
          id: "voting-title",
          view: {
            component: "ArticleCopy",
            props: {
              title: "Minority Voters",
              subtitle: "A Changing Political Landscape",
              byline: "By Political Analysis Team",
              date: "2024-01-10",
              align: "center",
              textColor: "white",
              fontSize: "2xl",
            },
          },
        },
      ],
    },
    {
      key: "demographics-data",
      steps: [
        {
          id: "demographics-text",
          view: {
            component: "ArticleCopy",
            props: {
              content: `<p>The demographic composition of American voters continues to evolve, with minority communities playing an increasingly significant role in shaping electoral outcomes.</p>
                       <p>Understanding these trends is crucial for both political parties and democracy itself.</p>`,
              maxWidth: "700px",
              align: "left",
              fontSize: "lg",
            },
          },
        },
      ],
    },
  ],
};
