import type { Meta, StoryObj } from '@storybook/react';
import { TrustBadge } from './TrustBadge';

const meta = {
  title: 'Common/TrustBadge',
  component: TrustBadge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof TrustBadge>;

export default meta;
type Story = StoryObj<typeof TrustBadge>;

export const Default: Story = {
  args: {},
};
