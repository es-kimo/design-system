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
const people = ['박서연', '최민준', '정하린'];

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
          정산 알림 받기
        </label>
        <Field.Root>
          <Field.Label style={option}>
            <Checkbox.Root>
              <Checkbox.Indicator />
            </Checkbox.Root>
            마감 하루 전에 알리기
          </Field.Label>
          <Field.Description>아직 안 보낸 사람에게만 알려요.</Field.Description>
        </Field.Root>
        <Field.Root invalid>
          <Field.Label style={option}>
            <Checkbox.Root>
              <Checkbox.Indicator />
            </Checkbox.Root>
            금액과 받는 사람을 확인했어요
          </Field.Label>
          <Field.Error match>확인하면 보낼 수 있어요.</Field.Error>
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

      <CheckboxGroup.Root aria-label="같이 나눌 사람" defaultValue={['박서연']} allValues={people}>
        <label htmlFor="people" style={option}>
          <Checkbox.Root id="people" parent>
            <Checkbox.Indicator />
          </Checkbox.Root>
          모두 고르기
        </label>
        {people.map((person) => (
          <label key={person} htmlFor={person} style={option}>
            <Checkbox.Root id={person} value={person}>
              <Checkbox.Indicator />
            </Checkbox.Root>
            {person}
          </label>
        ))}
      </CheckboxGroup.Root>
    </div>
  ),
};
