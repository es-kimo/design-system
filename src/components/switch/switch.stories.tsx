import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../field';
import { Switch } from '.';

const meta = { title: 'Switch', component: Switch.Root } satisfies Meta<typeof Switch.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const sizes = ['sm', 'md', 'lg'] as const;
const states = [
  { name: 'Off', props: {} },
  { name: 'On', props: { defaultChecked: true } },
  { name: 'Disabled', props: { disabled: true } },
  { name: 'Disabled on', props: { disabled: true, defaultChecked: true } },
] as const;
const option = { display: 'flex', alignItems: 'center', gap: 8 };

export const SizesAndStates: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 48, padding: 12, fontSize: 14 }}>
      <div style={{ display: 'grid', gap: 12 }}>
        {states.map(({ name, props }) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {sizes.map((size) => (
              <Switch.Root key={size} size={size} aria-label={`${name} ${size}`} {...props}>
                <Switch.Thumb />
              </Switch.Root>
            ))}
            {name}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gap: 24, width: 240 }}>
        <label htmlFor="wrapped" style={option}>
          <Switch.Root id="wrapped" defaultChecked>
            <Switch.Thumb />
          </Switch.Root>
          Wrapped in a label
        </label>
        <Field.Root>
          <Field.Label style={option}>
            <Switch.Root>
              <Switch.Thumb />
            </Switch.Root>
            Field label
          </Field.Label>
          <Field.Description>Described by the field.</Field.Description>
        </Field.Root>
        <Field.Root invalid>
          <Field.Label style={option}>
            <Switch.Root>
              <Switch.Thumb />
            </Switch.Root>
            Accept terms
          </Field.Label>
          <Field.Error match>You must accept the terms.</Field.Error>
        </Field.Root>
        <Field.Root invalid>
          <Field.Label style={option}>
            <Switch.Root defaultChecked>
              <Switch.Thumb />
            </Switch.Root>
            Invalid on
          </Field.Label>
        </Field.Root>
      </div>
    </div>
  ),
};
