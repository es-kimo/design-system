import { Button } from '../../components/button';
import { Field } from '../../components/field';
import { Form } from '../../components/form';
import { Input } from '../../components/input';
import { XIcon } from '../../icons';
import '../layout.css';

export function NarrowForm({ onSubmit }: { onSubmit?: (values: Record<string, string>) => void }) {
  return (
    <div className="screen">
      <header className="screen-head">
        <Button.Root
          aria-label="닫기"
          variant="ghost"
          tone="neutral"
          className="screen-icon-button"
        >
          <XIcon />
        </Button.Root>
        <h1>새 정산</h1>
      </header>
      <main className="screen-body">
        <Form.Root id="new-settlement" className="screen-form" onFormSubmit={onSubmit}>
          <Field.Root name="name" validate={(value) => (value ? null : '모임 이름을 적어 주세요.')}>
            <Field.Label>모임 이름</Field.Label>
            <Input.Root defaultValue="주말 등산 모임" />
            <Field.Error />
          </Field.Root>
          <Field.Root
            name="total"
            validate={(value) => (value ? null : '전체 금액을 적어 주세요.')}
          >
            <Field.Label>전체 금액</Field.Label>
            <Input.Group>
              <Input.Root inputMode="numeric" defaultValue="96,000" />
              <Input.Suffix>원</Input.Suffix>
            </Input.Group>
            <Field.Description>네 명이 나누면 한 사람에 24,000원이에요.</Field.Description>
            <Field.Error />
          </Field.Root>
        </Form.Root>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root type="submit" form="new-settlement" size="lg">
          다음
        </Button.Root>
      </footer>
    </div>
  );
}
