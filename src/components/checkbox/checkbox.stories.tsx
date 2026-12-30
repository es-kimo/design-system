import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../field';
import { Checkbox, CheckboxGroup } from '.';

const meta = { title: 'Checkbox', component: Checkbox.Root } satisfies Meta<typeof Checkbox.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const sizes = ['sm', 'md', 'lg'] as const;
const states = [
  { name: 'Unchecked', props: {} },
  { name: 'Checked', props: { defaultChecked: true } },
  { name: 'Indeterminate', props: { indeterminate: true } },
  { name: 'Disabled', props: { disabled: true } },
  { name: 'Disabled checked', props: { disabled: true, defaultChecked: true } },
] as const;
const option = { display: 'flex', alignItems: 'center', gap: 8 };
const fruits = ['Apple', 'Banana', 'Cherry'];

export const StatesAndGroup: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 48, padding: 12, fontSize: 14 }}>
      <div style={{ display: 'grid', gap: 12 }}>
        {states.map(({ name, props }) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {sizes.map((size) => (
              <Checkbox.Root key={size} size={size} aria-label={`${name} ${size}`} {...props}>
                <Checkbox.Indicator />
              </Checkbox.Root>
            ))}
            {name}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gap: 24, width: 240 }}>
        <label htmlFor="wrapped" style={option}>
          <Checkbox.Root id="wrapped" defaultChecked>
            <Checkbox.Indicator />
          </Checkbox.Root>
          Wrapped in a label
        </label>
        <Field.Root>
          <Field.Label style={option}>
            <Checkbox.Root>
              <Checkbox.Indicator />
            </Checkbox.Root>
            Field label
          </Field.Label>
          <Field.Description>Described by the field.</Field.Description>
        </Field.Root>
        <Field.Root invalid>
          <Field.Label style={option}>
            <Checkbox.Root>
              <Checkbox.Indicator />
            </Checkbox.Root>
            Accept terms
          </Field.Label>
          <Field.Error match>You must accept the terms.</Field.Error>
        </Field.Root>
        <Field.Root invalid>
          <Field.Label style={option}>
            <Checkbox.Root defaultChecked>
              <Checkbox.Indicator />
            </Checkbox.Root>
            Invalid checked
          </Field.Label>
        </Field.Root>
      </div>

      <CheckboxGroup.Root aria-label="Fruits" defaultValue={['Apple']} allValues={fruits}>
        <label htmlFor="fruits" style={option}>
          <Checkbox.Root id="fruits" parent>
            <Checkbox.Indicator />
          </Checkbox.Root>
          All fruits
        </label>
        {fruits.map((fruit) => (
          <label key={fruit} htmlFor={fruit} style={option}>
            <Checkbox.Root id={fruit} value={fruit}>
              <Checkbox.Indicator />
            </Checkbox.Root>
            {fruit}
          </label>
        ))}
      </CheckboxGroup.Root>
    </div>
  ),
};
