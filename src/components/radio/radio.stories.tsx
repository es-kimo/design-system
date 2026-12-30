import { Fieldset } from '@base-ui/react/fieldset';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../field';
import { Radio, RadioGroup } from '.';

const meta = { title: 'Radio', component: Radio.Root } satisfies Meta<typeof Radio.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const sizes = ['sm', 'md', 'lg'] as const;
const states = [
  { name: 'Unchecked', props: {} },
  { name: 'Checked', props: { defaultValue: 'on' } },
  { name: 'Disabled', props: { disabled: true } },
  { name: 'Disabled checked', props: { disabled: true, defaultValue: 'on' } },
] as const;
const option = { display: 'flex', alignItems: 'center', gap: 8 };
const legend = { marginBottom: 4, fontWeight: 600 };
const plans = ['Free', 'Pro', 'Team'];

export const StatesAndGroup: Story = {
  args: { value: 'on' },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 48, padding: 12, fontSize: 14 }}>
      <div style={{ display: 'grid', flex: 'none', gap: 12 }}>
        {states.map(({ name, props }) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {sizes.map((size) => (
              <RadioGroup.Root key={size} aria-label={`${name} ${size}`} {...props}>
                <Radio.Root size={size} value="on" aria-label={`${name} ${size}`}>
                  <Radio.Indicator />
                </Radio.Root>
              </RadioGroup.Root>
            ))}
            {name}
          </div>
        ))}
      </div>

      <RadioGroup.Root aria-label="Plan" defaultValue="Pro">
        {plans.map((plan) => (
          <label key={plan} htmlFor={`plan-${plan}`} style={option}>
            <Radio.Root id={`plan-${plan}`} value={plan}>
              <Radio.Indicator />
            </Radio.Root>
            {plan}
          </label>
        ))}
      </RadioGroup.Root>

      <Field.Root name="billing" style={{ width: 180 }}>
        <Fieldset.Root render={<RadioGroup.Root defaultValue="Monthly" />}>
          <Fieldset.Legend style={legend}>Billing</Fieldset.Legend>
          {['Monthly', 'Yearly'].map((cycle) => (
            <Field.Item key={cycle}>
              <Field.Label style={option}>
                <Radio.Root value={cycle}>
                  <Radio.Indicator />
                </Radio.Root>
                {cycle}
              </Field.Label>
            </Field.Item>
          ))}
        </Fieldset.Root>
        <Field.Description>Described by the field.</Field.Description>
      </Field.Root>

      <Field.Root name="seat" invalid style={{ width: 180 }}>
        <Fieldset.Root render={<RadioGroup.Root defaultValue="Window" />}>
          <Fieldset.Legend style={legend}>Seat</Fieldset.Legend>
          {['Window', 'Aisle'].map((seat) => (
            <Field.Item key={seat}>
              <Field.Label style={option}>
                <Radio.Root value={seat}>
                  <Radio.Indicator />
                </Radio.Root>
                {seat}
              </Field.Label>
            </Field.Item>
          ))}
        </Fieldset.Root>
        <Field.Error match>That seat is taken.</Field.Error>
      </Field.Root>
    </div>
  ),
};
