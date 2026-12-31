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
const splits = ['똑같이 나누기', '금액으로 나누기', '비율로 나누기'];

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

      <RadioGroup.Root
        aria-label="나누는 방법"
        defaultValue="똑같이 나누기"
        style={{ flex: 'none' }}
      >
        {splits.map((split, index) => (
          // An id cannot hold a space: `aria-labelledby` reads it as a list of ids.
          <label key={split} htmlFor={`split-${index}`} style={option}>
            <Radio.Root id={`split-${index}`} value={split}>
              <Radio.Indicator />
            </Radio.Root>
            {split}
          </label>
        ))}
      </RadioGroup.Root>

      <Field.Root name="reminder" style={{ width: 180 }}>
        <Fieldset.Root render={<RadioGroup.Root defaultValue="하루 전" />}>
          <Fieldset.Legend style={legend}>마감 알림</Fieldset.Legend>
          {['하루 전', '마감하는 날'].map((reminder) => (
            <Field.Item key={reminder}>
              <Field.Label style={option}>
                <Radio.Root value={reminder}>
                  <Radio.Indicator />
                </Radio.Root>
                {reminder}
              </Field.Label>
            </Field.Item>
          ))}
        </Fieldset.Root>
        <Field.Description>아직 안 보낸 사람에게만 알려요.</Field.Description>
      </Field.Root>

      <Field.Root name="account" invalid style={{ width: 180 }}>
        <Fieldset.Root render={<RadioGroup.Root defaultValue="모임 통장" />}>
          <Fieldset.Legend style={legend}>받을 계좌</Fieldset.Legend>
          {['모임 통장', '내 통장'].map((account) => (
            <Field.Item key={account}>
              <Field.Label style={option}>
                <Radio.Root value={account}>
                  <Radio.Indicator />
                </Radio.Root>
                {account}
              </Field.Label>
            </Field.Item>
          ))}
        </Fieldset.Root>
        <Field.Error match>모임 통장으로는 지금 받을 수 없어요.</Field.Error>
      </Field.Root>
    </div>
  ),
};
