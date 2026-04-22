import type { Meta, StoryObj } from '@storybook/react';
import { SidebarContent } from './Sidebar';

const meta = {
  title: 'Layout/Sidebar',
  component: SidebarContent,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SidebarContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithOnNavigate: Story = {
  args: {
    onNavigate: () => console.log('Navigate'),
  },
};
