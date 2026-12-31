import { useState } from 'react';
import { Breadcrumb } from '../../components/breadcrumb';
import { Button } from '../../components/button';
import { Checkbox } from '../../components/checkbox';
import { Field } from '../../components/field';
import { Form } from '../../components/form';
import { Input } from '../../components/input';
import '../layout.css';

/** 왼쪽 내비게이션은 목록(wide-list.tsx)과 같아서 여기서는 뺐어요. `<div className="screen pc">` 안에 Nav.Root 다음에 둬요. */
export function WideForm({ onSubmit }: { onSubmit?: (values: Record<string, string>) => void }) {
  const [agreed, setAgreed] = useState(false);
  return (
    <main className="pc-main">
      <div className="pc-content">
        <Breadcrumb.Root aria-label="현재 위치">
          <Breadcrumb.List>
            <Breadcrumb.Item>
              <Breadcrumb.Link href="/groups">모임</Breadcrumb.Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item>
              <Breadcrumb.Link href="/groups/1">주말 등산 모임</Breadcrumb.Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item>
              <Breadcrumb.Page>새 정산</Breadcrumb.Page>
            </Breadcrumb.Item>
          </Breadcrumb.List>
        </Breadcrumb.Root>
        <header className="pc-head">
          <h1>새 정산</h1>
        </header>
        <div className="pc-columns">
          <Form.Root id="new-settlement" className="pc-form" onFormSubmit={onSubmit}>
            <Field.Root
              name="name"
              orientation="horizontal"
              validate={(value) => (value ? null : '모임 이름을 적어 주세요.')}
            >
              <Field.Label>모임 이름</Field.Label>
              <Input.Root defaultValue="주말 등산 모임" />
              <Field.Error />
            </Field.Root>
            <Field.Root
              name="total"
              orientation="horizontal"
              validate={(value) => (value ? null : '전체 금액을 적어 주세요.')}
            >
              <Field.Label>전체 금액</Field.Label>
              <Input.Group>
                <Input.Root inputMode="numeric" defaultValue="96,000" />
                <Input.Suffix>원</Input.Suffix>
              </Input.Group>
              <Field.Error />
            </Field.Root>
          </Form.Root>
          <aside>
            <div className="pc-section-head">
              <h2>보내기 전 확인</h2>
            </div>
            <dl className="screen-receipt screen-sheet-receipt">
              <dt>전체 금액</dt>
              <dd>96,000원</dd>
              <dt data-total data-lead>
                한 사람에
              </dt>
              <dd data-total data-lead data-strong>
                24,000원
              </dd>
            </dl>
            {/* biome-ignore lint/a11y/noLabelWithoutControl: Checkbox.Root is the control. */}
            <label className="screen-agree">
              <Checkbox.Root checked={agreed} onCheckedChange={setAgreed}>
                <Checkbox.Indicator />
              </Checkbox.Root>
              <span>
                받는 분에게 내 이름과 받을 계좌가 보여요. <strong>동의해요</strong>
              </span>
            </label>
            <Form.Actions>
              <Button.Root
                variant="soft"
                tone="neutral"
                render={<a href="/groups/1" />}
                nativeButton={false}
              >
                취소
              </Button.Root>
              <Button.Root
                type="submit"
                form="new-settlement"
                disabled={!agreed}
                focusableWhenDisabled
              >
                {agreed ? '보내기' : '동의하면 보낼 수 있어요'}
              </Button.Root>
            </Form.Actions>
          </aside>
        </div>
      </div>
    </main>
  );
}
