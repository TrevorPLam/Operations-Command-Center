import type { Meta, StoryObj } from '@storybook/react';
import { LoadingFallback } from './LoadingFallback';

const meta = {
  title: 'Common/LoadingFallback',
  component: LoadingFallback,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof LoadingFallback>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const CustomMessage: Story = {
  args: {
    message: 'Loading your data...',
  },
};
