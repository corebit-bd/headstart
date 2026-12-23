import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Contact } from "./Contact";

const meta = {
  title: "Home/Contact",
  component: Contact,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Contact>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
