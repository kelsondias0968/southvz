import preview1 from "@/assets/preview-1.jpg";
import preview2 from "@/assets/preview-2.jpg";
import preview3 from "@/assets/preview-3.jpg";
import preview4 from "@/assets/preview-4.jpg";
import preview5 from "@/assets/preview-5.jpg";
import preview6 from "@/assets/preview-6.jpg";

export type ChatStep = {
  type: "bot-text" | "bot-images" | "bot-video" | "user-options" | "pricing";
  text?: string;
  images?: string[];
  video?: string;
  options?: string[];
  typingDelay?: number; // ms to show typing before message
};

export const chatFlow: ChatStep[] = [
  {
    type: "bot-text",
    text: "Are you somewhere private to see the hottest anonymous slay queens in Mzansi? 🔥",
    typingDelay: 3000,
  },
  {
    type: "user-options",
    options: ["Yes ✅"],
  },
  {
    type: "bot-text",
    text: "Lekker bru, let me send you a taste of what's inside this secret group.",
    typingDelay: 3000,
  },
  {
    type: "bot-text",
    text: "These slay queens go all out — the most fire content and they still live their normal lives 🔥🔥 No one even knows.\n\nYour neighbour or even your cousin could be one of these okes and her family would never suspect a thing.\n\nCheck below, I'm dropping some pics of our anonymous hotties 👇",
    typingDelay: 5000,
  },
  {
    type: "bot-images",
    images: [preview1, preview2, preview3, preview4, preview5],
    typingDelay: 3000,
  },
  {
    type: "bot-text",
    text: "Lekker hey? 😏",
    typingDelay: 3000,
  },
  {
    type: "user-options",
    options: ["Sharp 🔥"],
  },
  {
    type: "bot-text",
    text: "That's just a preview bru, you'll see amateur videos of women who are absolutely mad about it 🔥\n\nThey record themselves and send it to us without fear. In this group they can be who they really are — no filter, no shame.",
    typingDelay: 5000,
  },
  {
    type: "bot-text",
    text: "You really want to be part of this? 🤔",
    typingDelay: 3000,
  },
  {
    type: "user-options",
    options: ["Sharp, let's go 💯"],
  },
  {
    type: "bot-text",
    text: "And if you want, you can arrange to meet these skhokho slay queens who are hungry for action — and it's not a paid thing 💰\n\nJust two people who want the same thing, sharp sharp.",
    typingDelay: 5000,
  },
  {
    type: "bot-video",
    video: "/kilamba.mp4",
    typingDelay: 7000,
  },
  {
    type: "bot-text",
    text: "These two met in the anonymous group and had a fire afternoon in Sandton 🏠🔥",
    typingDelay: 5000,
  },
  {
    type: "bot-text",
    text: "But you gotta keep this lowkey bru 🤫\nDon't tell anyone what we do here, eish.",
    typingDelay: 3000,
  },
  {
    type: "user-options",
    options: ["Sharp, I'll keep it quiet 🤐"],
  },
  {
    type: "bot-text",
    text: "What's your type of woman? 👀",
    typingDelay: 3000,
  },
  {
    type: "user-options",
    options: ["Slim and fire 🍑", "Thick and juicy 🍑", "Any will do 😈"],
  },
  {
    type: "bot-text",
    text: "Lekker, we've got everything you're looking for 🔥\n\nNo matter where in Mzansi you are, there's always a skhokho ready for you. 😈",
    typingDelay: 5000,
  },
  {
    type: "bot-video",
    video: "/video1.mp4",
    typingDelay: 7000,
  },
  {
    type: "bot-video",
    video: "/video2.mp4",
    typingDelay: 7000,
  },
  {
    type: "bot-video",
    video: "/video3.mp4",
    typingDelay: 7000,
  },
  {
    type: "bot-text",
    text: "This group is 100% private 🔒\nTo get in you need to pass through a filter.",
    typingDelay: 5000,
  },
  {
    type: "bot-text",
    text: "You can access through 3 plans: 👇",
    typingDelay: 3000,
  },
  {
    type: "pricing",
  },
];
