import type { Meta, StoryObj } from '@storybook/react';
import { Timeline } from './Timeline';

const meta = {
  title: 'Common/Timeline',
  component: Timeline,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof Timeline>;

export const Default: Story = {
  args: {
    items: [
      {
        date: '2024-01-15',
        title: 'Project Launch',
        description: 'Successfully launched the new platform',
      },
      {
        date: '2024-02-20',
        title: 'Feature Update',
        description: 'Added new analytics dashboard',
      },
      {
        date: '2024-03-10',
        title: 'Milestone Reached',
        description: 'Achieved 10,000 active users',
      },
    ],
  },
};

export const SingleItem: Story = {
  args: {
    items: [
      {
        date: '2024-01-15',
        title: 'Project Launch',
        description: 'Successfully launched the new platform',
      },
    ],
  },
};

export const ManyItems: Story = {
  args: {
    items: [
      {
        date: '2023-01-15',
        title: 'Project Start',
        description: 'Initial project kickoff',
      },
      {
        date: '2023-06-20',
        title: 'Beta Release',
        description: 'Launched beta version to select users',
      },
      {
        date: '2023-09-10',
        title: 'Public Launch',
        description: 'Released to general public',
      },
      {
        date: '2024-01-15',
        title: 'Major Update',
        description: 'Released version 2.0 with new features',
      },
      {
        date: '2024-04-20',
        title: 'Expansion',
        description: 'Expanded to new markets',
      },
    ],
  },
};
