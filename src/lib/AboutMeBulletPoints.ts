import { BulletPoint } from "@/utils/types";
import { laptop } from "@/utils/imagesExports";
import { magnifying } from "@/utils/imagesExports";
import { tools } from "@/utils/imagesExports";

export const BULLET_POINTS: BulletPoint[] = [
  {
    emoticon: "💻",
    text: "In love with building different forms of **great software** for **multiple platforms**.",
    src: laptop,
    alt: "laptopIcon",
  },
  {
    emoticon: "🔎",
    text: "Always up for **contributing** to new projects and **collaborating** with **talented** people in the industry.",
    src: magnifying,
    alt: "magnifyingIcon",
  },
  {
    emoticon: "🛠",
    text: "Currently keeping money moving and identities safe at **Atrato**, for our 100k+ borrowers. I've also built **native apps**, **IoT** devices, **VR** experiences and **AI** prototypes.",
    src: tools,
    alt: "toolsIcon",
  },
];
