import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircleAlertIcon, InboxIcon, PlusIcon } from '../../icons';
import { Button } from '../button';
import { EmptyState } from '.';

const meta = { title: 'EmptyState', component: EmptyState.Root } satisfies Meta<
  typeof EmptyState.Root
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <EmptyState.Root>
      <EmptyState.Icon>
        <InboxIcon />
      </EmptyState.Icon>
      <EmptyState.Title render={(props) => <h2 {...props} />}>No projects yet</EmptyState.Title>
      <EmptyState.Description>
        Projects you create will show up here. Start with a blank one or import an existing
        repository.
      </EmptyState.Description>
      <EmptyState.Actions>
        <Button.Root>
          <PlusIcon />
          New project
        </Button.Root>
        <Button.Root variant="outline" tone="neutral">
          Import
        </Button.Root>
      </EmptyState.Actions>
    </EmptyState.Root>
  ),
};

export const ErrorTone: Story = {
  render: () => (
    <EmptyState.Root tone="danger">
      <EmptyState.Icon>
        <CircleAlertIcon />
      </EmptyState.Icon>
      <EmptyState.Title render={(props) => <h2 {...props} />}>
        Could not load projects
      </EmptyState.Title>
      <EmptyState.Description>
        The server did not respond. Check your connection and try again.
      </EmptyState.Description>
      <EmptyState.Actions>
        <Button.Root variant="outline" tone="neutral">
          Try again
        </Button.Root>
      </EmptyState.Actions>
    </EmptyState.Root>
  ),
};
