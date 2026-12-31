import { Separator } from '../../components/separator';
import { Switch } from '../../components/switch';
import '../layout.css';

const alerts = [
  { id: 'paid', title: '정산 알림', note: '누가 돈을 보내면 알려드려요', on: true },
  { id: 'night', title: '밤에는 조용히', note: '밤 10시부터 아침 8시까지', on: false },
];

/** 왼쪽 내비게이션은 목록(wide-list.tsx)과 같아서 여기서는 뺐어요. `<div className="screen pc">` 안에 Nav.Root 다음에 둬요. */
export function WideSettings() {
  return (
    <main className="pc-main">
      <div className="pc-content">
        <header className="pc-head">
          <h1>내 정보</h1>
        </header>
        <section className="pc-settings-section">
          <h2>알림</h2>
          <div>
            {alerts.map(({ id, title, note, on }) => (
              <div key={id} className="screen-row" data-setting>
                <div className="screen-row-main">
                  <label className="screen-row-label" htmlFor={id}>
                    {title}
                  </label>
                  <div className="screen-row-meta" id={`${id}-note`}>
                    {note}
                  </div>
                </div>
                <Switch.Root id={id} aria-describedby={`${id}-note`} defaultChecked={on}>
                  <Switch.Thumb />
                </Switch.Root>
              </div>
            ))}
          </div>
        </section>
        <div className="pc-rest screen-links">
          <a className="screen-link" href="/logout">
            로그아웃
          </a>
          <Separator.Root orientation="vertical" />
          <a className="screen-link" href="/leave">
            탈퇴하기
          </a>
        </div>
      </div>
    </main>
  );
}
