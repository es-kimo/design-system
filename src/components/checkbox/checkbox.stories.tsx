import type { Meta, StoryObj } from '@storybook/react-vite';
import { useId, useState } from 'react';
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

const terms = [
  { value: 'service', label: '서비스 이용약관', kind: '필수' },
  { value: 'privacy', label: '개인정보 수집·이용', kind: '필수' },
  { value: 'marketing', label: '마케팅 정보 받기', kind: '선택' },
];
const alerts = [
  { value: 'request', label: '정산 요청', note: '누가 정산을 요청하면 알려요.' },
  { value: 'deadline', label: '마감 하루 전', note: '아직 보내지 않은 정산이 있을 때만.' },
  { value: 'member', label: '새 멤버', note: '모임에 누가 들어오면 알려요.' },
];
const line = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  fontSize: 15,
  fontWeight: 400,
  lineHeight: 1.5,
};
const note = { color: 'var(--ds-color-fg-subtle)', fontSize: 13 };
const name = { color: 'var(--ds-color-fg-muted)', fontSize: 12, fontWeight: 600 };
const block = { display: 'grid', alignContent: 'start', gap: 10 };

interface TermsProps {
  label: string;
  defaultValue?: string[];
  disabled?: boolean;
  /** Says which required terms are missing, once someone tried to go on without them. */
  checking?: boolean;
}

function Terms({ label, defaultValue = [], disabled, checking }: TermsProps) {
  const [value, setValue] = useState(defaultValue);
  const error = useId();
  const missing = (term: (typeof terms)[number]) =>
    checking && term.kind === '필수' && !value.includes(term.value);
  return (
    <div style={block}>
      <div style={name}>{label}</div>
      <CheckboxGroup.Root
        aria-label="약관 동의"
        aria-describedby={terms.some(missing) ? error : undefined}
        value={value}
        onValueChange={setValue}
        allValues={terms.map((term) => term.value)}
        disabled={disabled}
      >
        <Field.Root>
          <Field.Label style={{ ...line, fontWeight: 600 }}>
            <Checkbox.Root parent>
              <Checkbox.Indicator />
            </Checkbox.Root>
            전체 동의
          </Field.Label>
        </Field.Root>
        {terms.map((term) => (
          <Field.Root key={term.value} invalid={missing(term)}>
            <Field.Label style={line}>
              <Checkbox.Root value={term.value}>
                <Checkbox.Indicator />
              </Checkbox.Root>
              <span>
                {term.label} <span style={note}>{term.kind}</span>
              </span>
            </Field.Label>
          </Field.Root>
        ))}
      </CheckboxGroup.Root>
      {terms.some(missing) && (
        <Field.Root invalid style={{ marginTop: -4 }}>
          <Field.Error match id={error}>
            필수 항목에 동의해 주세요.
          </Field.Error>
        </Field.Root>
      )}
    </div>
  );
}

export const Group: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: '28px 32px',
        padding: 16,
      }}
    >
      <Terms label="None" />
      <Terms label="Some" defaultValue={['service', 'marketing']} />
      <Terms label="All" defaultValue={['service', 'privacy', 'marketing']} />
      <Terms label="Invalid" defaultValue={['marketing']} checking />
      <div style={block}>
        <div id="alerts" style={{ fontSize: 14, fontWeight: 600 }}>
          알림 받을 일
        </div>
        <CheckboxGroup.Root aria-labelledby="alerts" defaultValue={['request', 'deadline']}>
          {alerts.map((alert) => (
            <div key={alert.value} style={{ ...line, alignItems: 'start' }}>
              <Checkbox.Root
                id={`alert-${alert.value}`}
                value={alert.value}
                aria-describedby={`alert-${alert.value}-note`}
              >
                <Checkbox.Indicator />
              </Checkbox.Root>
              <div>
                <label htmlFor={`alert-${alert.value}`}>{alert.label}</label>
                <div id={`alert-${alert.value}-note`} style={note}>
                  {alert.note}
                </div>
              </div>
            </div>
          ))}
        </CheckboxGroup.Root>
      </div>
      <Terms label="Disabled" defaultValue={['service', 'privacy']} disabled />
    </div>
  ),
};
