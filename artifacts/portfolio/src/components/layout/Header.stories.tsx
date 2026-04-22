import type { Meta, StoryObj } from '@storybook/react';
import { Header } from './Header';

const meta = {
  title: 'Layout/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Dashboard',
  },
};

export const WithSubtitle: Story = {
  args: {
    title: 'Capabilities',
    subtitle: 'Core competencies and specialized skills that drive operational excellence.',
  },
};

export const WithActions: Story = {
  args: {
    title: 'Case Studies',
    subtitle: 'Real-world examples of problem-solving and impact delivery.',
    actions: <button className="px-4 py-2 bg-primary text-primary-foreground rounded">Add Case</button>,
  },
};

export const WithTrailingCrumb: Story = {
  args: {
    title: 'Learning Log',
    trailingCrumb: 'System Design',
  },
};
