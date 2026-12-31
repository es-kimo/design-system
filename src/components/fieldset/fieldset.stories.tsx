import type { Meta, StoryObj } from '@storybook/react-vite';
import { CheckIcon, ChevronDownIcon } from '../../icons';
import { Button } from '../button';
import { Field } from '../field';
import { Input } from '../input';
import { Radio, RadioGroup } from '../radio';
import { Select } from '../select';
import { Fieldset } from '.';

const meta = { title: 'Fieldset', component: Fieldset.Root } satisfies Meta<typeof Fieldset.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const banks = ['카카오뱅크', '토스뱅크', '국민은행', '신한은행', '우리은행'];
const splits = ['똑같이 나누기', '금액 직접 정하기', '비율로 나누기'];
const option = { display: 'flex', alignItems: 'center', gap: 12, fontSize: 15, fontWeight: 400 };
const digits = { fontVariantNumeric: 'tabular-nums' };

/** The fields inside carry no visible label of their own: the legend is the label they share. */
function Bank() {
  return (
    <Field.Root>
      <Select.Root defaultValue="카카오뱅크">
        <Select.Trigger aria-label="은행">
          <Select.Value />
          <Select.Icon>
            <ChevronDownIcon />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner sideOffset={4} alignItemWithTrigger={false}>
            <Select.Popup>
              <Select.List>
                {banks.map((bank) => (
                  <Select.Item key={bank} value={bank}>
                    <Select.ItemText>{bank}</Select.ItemText>
                    <Select.ItemIndicator>
                      <CheckIcon />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </Field.Root>
  );
}

interface AccountProps {
  disabled?: boolean;
  invalid?: boolean;
  help: string;
}

function Account({ disabled, invalid, help }: AccountProps) {
  return (
    <Fieldset.Root disabled={disabled}>
      <Fieldset.Legend>받을 계좌</Fieldset.Legend>
      <Bank />
      {/* Help and errors are said once for the set, under its last field. */}
      <Field.Root invalid={invalid}>
        <Input.Root
          aria-label="계좌 번호"
          inputMode="numeric"
          defaultValue="3333-01-2345678"
          style={digits}
        />
        {invalid ? (
          <Field.Error match>{help}</Field.Error>
        ) : (
          <Field.Description>{help}</Field.Description>
        )}
      </Field.Root>
    </Fieldset.Root>
  );
}

export const FieldsAndRows: Story = {
  parameters: { screenshot: { width: 800, height: 560 } },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        alignItems: 'start',
        gap: '24px 32px',
        padding: 16,
      }}
    >
      <Account help="정산을 받을 계좌예요." />

      <Field.Root name="split">
        <Fieldset.Root render={<RadioGroup.Root defaultValue={splits[0]} />}>
          <Fieldset.Legend>정산 방식</Fieldset.Legend>
          {splits.map((split) => (
            <Field.Item key={split}>
              <Field.Label style={option}>
                <Radio.Root value={split}>
                  <Radio.Indicator />
                </Radio.Root>
                {split}
              </Field.Label>
            </Field.Item>
          ))}
        </Fieldset.Root>
      </Field.Root>

      <Fieldset.Root>
        <Fieldset.Legend>받을 주소</Fieldset.Legend>
        <div style={{ display: 'flex', gap: 8 }}>
          <Input.Root
            aria-label="우편번호"
            inputMode="numeric"
            defaultValue="04524"
            style={digits}
          />
          <Button.Root variant="soft" tone="neutral" style={{ flex: 'none' }}>
            주소 찾기
          </Button.Root>
        </div>
        <Input.Root aria-label="기본 주소" defaultValue="서울 중구 세종대로 110" />
        <Input.Root aria-label="상세 주소" placeholder="상세 주소" />
      </Fieldset.Root>

      <Account invalid help="계좌 번호를 확인해 주세요." />
      <Account disabled help="정산을 보낸 뒤에는 바꿀 수 없어요." />
    </div>
  ),
};
