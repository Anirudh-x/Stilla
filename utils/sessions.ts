import { ImageSourcePropType } from "react-native";

interface Session {
  id: number;
  title: string;
  description: string;
  image: ImageSourcePropType | undefined;
}

export const sessions: Session[] = [
  {
    id: 1,
    title: "Forest Path",
    description: "Mindful walking through nature",
    image: require("@/assets/sessions/forest-path.jpg")
  },
  {
    id: 2,
    title: "Forest Path",
    description: "Mindful walking through nature",
    image: require("@/assets/sessions/forest-path.jpg")
  },
  {
    id: 3,
    title: "Forest Path",
    description: "Mindful walking through nature",
    image: require("@/assets/sessions/forest-path.jpg")
  },
  {
    id: 4,
    title: "Forest Path",
    description: "Mindful walking through nature",
    image: require("@/assets/sessions/forest-path.jpg")
  },
  {
    id: 5,
    title: "Forest Path",
    description: "Mindful walking through nature",
    image: require("@/assets/sessions/forest-path.jpg")
  },
]