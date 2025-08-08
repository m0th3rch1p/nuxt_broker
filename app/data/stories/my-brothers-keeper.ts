import type { StoryData } from "~/types";

export const myBrothersKeeperStory: StoryData = {
  title: "My Brother's Keeper",
  scenes: [
    {
      key: "hero-intro",
      pin: true,
      steps: [
        {
          id: "hero-image",
          view: {
            component: "HeroImage",
            props: {
              src: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=1200&h=800&fit=crop",
              alt: "Hero image",
              width: "100vw",
              height: "100vh",
              fit: "cover",
              overlay: true,
            },
          },
          enter: [
            {
              target: "self",
              css: { opacity: "1", scale: "1" },
              duration: 0.8,
            },
          ],
          progress: [{ target: "self", css: { scale: "1.1" } }],
          exit: [{ target: "self", css: { opacity: "0" }, duration: 0.4 }],
        },
        {
          id: "hero-title",
          view: {
            component: "ArticleCopy",
            props: {
              title: "My Brother's Keeper",
              subtitle: "A Story of Brotherhood and Sacrifice",
              byline: "By Sarah Johnson",
              date: "2024-03-15",
              align: "center",
              textColor: "white",
              fontSize: "2xl",
            },
          },
          enter: [
            { target: "self", css: { y: "0", opacity: "1" }, duration: 0.6 },
          ],
          exit: [
            {
              target: "self",
              css: { y: "-80px", opacity: "0" },
              duration: 0.4,
            },
          ],
        },
      ],
    },
    // {
    //   key: "intro-text",
    //   steps: [
    //     {
    //       id: "opening-paragraph",
    //       view: {
    //         component: "ArticleCopy",
    //         props: {
    //           content: `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    //                    <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>`,
    //           bgColor: "rgba(255, 255, 255, 0.95)",
    //           padding: "3rem 2rem",
    //           maxWidth: "800px",
    //           align: "center",
    //         },
    //       },
    //       enter: [
    //         { target: "self", css: { y: "0", opacity: "1" }, duration: 0.8 },
    //       ],
    //     },
    //   ],
    // },
    // {
    //   key: "family-photo",
    //   pin: true,
    //   steps: [
    //     {
    //       id: "family-image",
    //       view: {
    //         component: "ImageContainer",
    //         props: {
    //           src: "https://images.unsplash.com/photo-1511895426328-dc8714efa8cd?w=1200&h=800&fit=crop",
    //           alt: "Family portrait",
    //           width: "80vw",
    //           height: "60vh",
    //           fit: "cover",
    //           rounded: true,
    //           shadow: true,
    //         },
    //       },
    //       enter: [
    //         {
    //           target: "self",
    //           css: { scale: "1", opacity: "1" },
    //           duration: 1.0,
    //         },
    //       ],
    //       progress: [{ target: "self", css: { scale: "1.05" } }],
    //     },
    //     {
    //       id: "family-caption",
    //       view: {
    //         component: "ArticleCopy",
    //         props: {
    //           content:
    //             '<p class="italic text-center">The Johnson family in 1995, before everything changed.</p>',
    //           align: "center",
    //           fontSize: "lg",
    //           textColor: "#666",
    //         },
    //       },
    //       enter: [
    //         { target: "self", css: { y: "0", opacity: "1" }, duration: 0.6 },
    //       ],
    //     },
    //   ],
    // },
    // {
    //   key: "story-development",
    //   steps: [
    //     {
    //       id: "story-text-1",
    //       view: {
    //         component: "ArticleCopy",
    //         props: {
    //           content: `<p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
    //                    <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>`,
    //           maxWidth: "700px",
    //           align: "left",
    //           fontSize: "lg",
    //           lineHeight: "relaxed",
    //         },
    //       },
    //     },
    //   ],
    // },
    // {
    //   key: "childhood-memories",
    //   pin: true,
    //   steps: [
    //     {
    //       id: "childhood-image",
    //       view: {
    //         component: "HeroImage",
    //         props: {
    //           src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&h=800&fit=crop",
    //           alt: "Childhood memories",
    //           width: "100vw",
    //           height: "100vh",
    //           fit: "cover",
    //           overlay: true,
    //           overlayOpacity: 0.4,
    //         },
    //       },
    //       enter: [{ target: "self", css: { opacity: "1" }, duration: 0.8 }],
    //       exit: [{ target: "self", css: { opacity: "0" }, duration: 0.6 }],
    //     },
    //     {
    //       id: "childhood-quote",
    //       view: {
    //         component: "ArticleCopy",
    //         props: {
    //           content:
    //             '<blockquote class="text-2xl font-light italic">"We were inseparable back then. Where one went, the other followed."</blockquote>',
    //           align: "center",
    //           textColor: "white",
    //           fontSize: "xl",
    //         },
    //       },
    //       enter: [
    //         { target: "self", css: { y: "0", opacity: "1" }, duration: 0.8 },
    //       ],
    //     },
    //   ],
    // },
  ],
};
