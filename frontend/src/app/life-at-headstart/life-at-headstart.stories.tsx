import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import LifeAtHeadStartPage from "../page";

const meta: Meta<typeof LifeAtHeadStartPage> = {
  title: "Pages/LifeAtHeadStartPage",
  component: LifeAtHeadStartPage,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof LifeAtHeadStartPage>;

export const Default: Story = {};