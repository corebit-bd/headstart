import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import ACCAQualificationOverview from "./ACCAQualificationOverview";

const meta = {
  title: "Home/ACCAQualificationOverview",
  component: ACCAQualificationOverview,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ACCAQualificationOverview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
