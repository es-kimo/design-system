import { useState } from 'react';
import { Button } from '../../components/button';
import { Checkbox } from '../../components/checkbox';
import { Sheet } from '../../components/sheet';
import '../layout.css';

export function NarrowConfirm({
  onSend,
  ...props
}: React.ComponentProps<typeof Sheet.Root> & { onSend?: () => void }) {
  const [agreed, setAgreed] = useState(false);
  return (
    <Sheet.Root {...props}>
      <Sheet.Portal>
        <Sheet.Backdrop />
        <Sheet.Viewport>
          <Sheet.Popup>
            <Sheet.Content>
              <Sheet.Title>이대로 보낼까요?</Sheet.Title>
              <Sheet.Description>보낸 뒤에도 마감 전까지는 고칠 수 있어요.</Sheet.Description>
              <dl className="screen-receipt screen-sheet-receipt">
                <dt>모임</dt>
                <dd>주말 등산 모임</dd>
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
              <div className="screen-actions">
                <Sheet.Close render={<Button.Root variant="soft" tone="neutral" size="lg" />}>
                  고치기
                </Sheet.Close>
                <Button.Root size="lg" disabled={!agreed} focusableWhenDisabled onClick={onSend}>
                  {agreed ? '보내기' : '동의하면 보낼 수 있어요'}
                </Button.Root>
              </div>
            </Sheet.Content>
          </Sheet.Popup>
        </Sheet.Viewport>
      </Sheet.Portal>
    </Sheet.Root>
  );
}
