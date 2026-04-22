import type { Meta, StoryObj } from '@storybook/react';
import { SectionHeader } from './SectionHeader';

const meta = {
  title: 'Common/SectionHeader',
  component: SectionHeader,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SectionHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Capabilities',
  },
};

export const WithDescription: Story = {
  args: {
    title: 'Case Studies',
    description: 'Real-world examples of problem-solving and impact delivery.',
  },
};

export const WithActions: Story = {
  args: {
    title: 'Projects',
    description: 'Personal and open-source projects.',
    actions: <button className="px-4 py-2 bg-primary text-primary-foreground rounded">View All</button>,
  },
};
