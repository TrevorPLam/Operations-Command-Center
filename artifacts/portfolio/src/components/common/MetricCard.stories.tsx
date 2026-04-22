import type { Meta, StoryObj } from '@storybook/react';
import { MetricCard } from './MetricCard';

const meta = {
  title: 'Common/MetricCard',
  component: MetricCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof MetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Total Revenue',
    value: '$124,500',
    description: 'Monthly recurring revenue',
  },
};

export const WithTrendUp: Story = {
  args: {
    label: 'Active Users',
    value: '2,847',
    delta: '+12.5%',
    trend: 'up',
    description: 'Users this month',
  },
};

export const WithTrendDown: Story = {
  args: {
    label: 'Bounce Rate',
    value: '32.4%',
    delta: '-2.1%',
    trend: 'down',
    description: 'Lower is better',
  },
};

export const WithTrendNeutral: Story = {
  args: {
    label: 'Sessions',
    value: '8,432',
    delta: '0.0%',
    trend: 'neutral',
    description: 'No change from last week',
  },
};

export const WithGroup: Story = {
  args: {
    label: 'Conversion Rate',
    value: '4.2%',
    group: 'Marketing',
    delta: '+0.8%',
    trend: 'up',
  },
};

export const Minimal: Story = {
  args: {
    label: 'Page Views',
    value: '45,231',
  },
};
