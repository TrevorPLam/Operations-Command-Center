import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumbs } from './Breadcrumbs';

const meta = {
  title: 'Common/Breadcrumbs',
  component: Breadcrumbs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dashboard: Story = {
  args: {},
};

export const WithTrailing: Story = {
  args: {
    trailing: 'Overview',
  },
};

export const Nested: Story = {
  args: {
    trailing: 'Learning Log',
  },
};
