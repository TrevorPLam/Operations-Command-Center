import type { Meta, StoryObj } from '@storybook/react';
import { ErrorBoundary } from './ErrorBoundary';

const meta = {
  title: 'Common/ErrorBoundary',
  component: ErrorBoundary,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ErrorBoundary>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <div className="p-4">Content that renders successfully</div>,
  },
};

export const WithError: Story = {
  args: {
    children: <div className="p-4">This will trigger an error</div>,
    hasError: true,
    error: new Error('Something went wrong'),
  },
};

export const CustomFallback: Story = {
  args: {
    children: <div className="p-4">Content with custom fallback</div>,
    fallback: (
      <div className="p-8 border rounded-lg bg-destructive/10">
        <h2 className="text-xl font-semibold mb-2">Custom Error UI</h2>
        <p className="text-muted-foreground">This is a custom error fallback component.</p>
      </div>
    ),
    hasError: true,
    error: new Error('Custom error'),
  },
};
