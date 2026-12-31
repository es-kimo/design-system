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
          정산 알림
        </label>
        <Field.Root>
          <Field.Label style={option}>
            <Switch.Root>
              <Switch.Thumb />
            </Switch.Root>
            밤에는 조용히
          </Field.Label>
          <Field.Description>밤 10시부터 아침 8시까지는 알리지 않아요.</Field.Description>
        </Field.Root>
        <Field.Root invalid>
          <Field.Label style={option}>
            <Switch.Root>
              <Switch.Thumb />
            </Switch.Root>
            마감 하루 전 알림
          </Field.Label>
          <Field.Error match>알림을 켜야 마감을 알려드릴 수 있어요.</Field.Error>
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
