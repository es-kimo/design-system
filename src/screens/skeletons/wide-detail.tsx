import { Button } from '../../components/button';
import { Sheet } from '../../components/sheet';
import { XIcon } from '../../icons';
import '../layout.css';

export function WideDetail(props: React.ComponentProps<typeof Sheet.Root>) {
  return (
    <Sheet.Root swipeDirection="right" {...props}>
      <Sheet.Portal>
        <Sheet.Backdrop />
        <Sheet.Viewport>
          <Sheet.Popup>
            <Sheet.Content>
              <Sheet.Header>
                <Sheet.Title>주말 등산 모임</Sheet.Title>
                <Sheet.Close
                  render={<Button.Root variant="ghost" tone="neutral" size="sm" />}
                  aria-label="닫기"
                >
                  <XIcon />
                </Sheet.Close>
              </Sheet.Header>
              <Sheet.Body className="pc-sheet">
                <p className="screen-label">받을 돈</p>
                <p className="screen-figure">48,000원</p>
                <p className="screen-label">4명 중 2명이 보냈어요.</p>
                <section className="pc-sheet-section">
                  <dl className="screen-receipt screen-sheet-receipt">
                    <dt>전체 금액</dt>
                    <dd>96,000원</dd>
                    <dt>한 사람에</dt>
                    <dd>24,000원</dd>
                    <dt>마감일</dt>
                    <dd>12월 31일 (목)</dd>
                  </dl>
                </section>
              </Sheet.Body>
              <Sheet.Footer>
                <Button.Root variant="soft" tone="neutral">
                  링크 복사
                </Button.Root>
                <Button.Root>알려주기</Button.Root>
              </Sheet.Footer>
            </Sheet.Content>
          </Sheet.Popup>
        </Sheet.Viewport>
      </Sheet.Portal>
    </Sheet.Root>
  );
}
