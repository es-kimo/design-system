import { Switch } from '../../components/switch';
import { ChevronRightIcon } from '../../icons';
import '../layout.css';

const alerts = [
  { id: 'paid', title: '정산 알림', note: '누가 돈을 보내면 알려드려요', on: true },
  { id: 'night', title: '밤에는 조용히', note: '밤 10시부터 아침 8시까지', on: false },
];

export function NarrowSettings() {
  return (
    <div className="screen">
      <header className="screen-head">
        <h1>내 정보</h1>
      </header>
      <main className="screen-body">
        <h2 className="screen-overline">알림</h2>
        <div className="screen-list">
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
        <div className="screen-band" />
        <h2 className="screen-overline">계정</h2>
        <div className="screen-list">
          <a className="screen-row" href="/account">
            <div className="screen-row-main">
              <div className="screen-row-label">받을 계좌 관리</div>
            </div>
            <span className="screen-chevron">
              카카오뱅크
              <ChevronRightIcon />
            </span>
          </a>
        </div>
        <div className="screen-rest">
          <a className="screen-link" href="/leave">
            탈퇴하기
          </a>
        </div>
      </main>
    </div>
  );
}
