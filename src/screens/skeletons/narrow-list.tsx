import { Button } from '../../components/button';
import { ChevronLeftIcon } from '../../icons';
import '../layout.css';

const waiting = [
  { name: '박서연', note: '12월 28일에 알림', amount: '24,000원' },
  { name: '최민준', note: '아직 알리지 않음', amount: '24,000원' },
];

export function NarrowList() {
  return (
    <div className="screen">
      <header className="screen-head">
        <Button.Root
          aria-label="뒤로"
          variant="ghost"
          tone="neutral"
          className="screen-icon-button"
        >
          <ChevronLeftIcon />
        </Button.Root>
        <h1>주말 등산 모임</h1>
      </header>
      <main className="screen-body">
        <section className="screen-section">
          <p className="screen-label">받을 돈</p>
          <p className="screen-figure">48,000원</p>
          <div className="screen-summary-foot">4명 중 2명이 보냈어요.</div>
        </section>
        <div className="screen-band" />
        <div className="screen-section-head">
          <h2>아직 안 보낸 사람</h2>
        </div>
        <div className="screen-list">
          {waiting.map(({ name, note, amount }) => (
            <div key={name} className="screen-row">
              <div className="screen-row-main">
                <div className="screen-row-title">{name}</div>
                <div className="screen-row-meta">{note}</div>
              </div>
              <div className="screen-amount">{amount}</div>
              <Button.Root variant="soft" size="sm">
                알려주기
              </Button.Root>
            </div>
          ))}
        </div>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root size="lg">정산 마감하기</Button.Root>
      </footer>
    </div>
  );
}
