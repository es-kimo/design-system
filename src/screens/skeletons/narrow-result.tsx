import { Button } from '../../components/button';
import { CheckIcon } from '../../icons';
import '../layout.css';

export function NarrowResult() {
  return (
    <div className="screen">
      <main className="screen-body screen-result">
        <span className="screen-mark">
          <CheckIcon />
        </span>
        <h1 className="screen-result-title">정산 요청을 보냈어요</h1>
        <p className="screen-result-note">세 명에게 24,000원씩 알렸어요.</p>
        <dl className="screen-receipt">
          <dt>모임</dt>
          <dd>주말 등산 모임</dd>
          <dt>받을 돈</dt>
          <dd data-strong>72,000원</dd>
          <dt>마감일</dt>
          <dd>12월 31일 (목)</dd>
        </dl>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root variant="soft" tone="neutral" size="lg">
          링크 복사
        </Button.Root>
        <Button.Root size="lg">홈으로</Button.Root>
      </footer>
    </div>
  );
}
