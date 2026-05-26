// Stylized SVG wireframes used as page previews in the technical spec.
// They imitate the real layout — sidebar, header, cards — without being real screenshots.

const COLORS = {
  bg: "var(--background)",
  card: "var(--card)",
  border: "var(--border)",
  primary: "var(--primary)",
  muted: "var(--muted)",
  accent: "var(--accent)",
};

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="rounded-lg border bg-muted/40 p-3">
      <svg viewBox="0 0 800 460" className="w-full h-auto rounded-md bg-card border">
        {children}
      </svg>
      <p className="text-xs text-muted-foreground mt-2 text-center">{label}</p>
    </div>
  );
}

// Shared chrome: sidebar + header
function Chrome({ active }: { active: number }) {
  const items = [60, 90, 120, 150, 180, 210, 240];
  return (
    <>
      {/* sidebar */}
      <rect x="0" y="0" width="160" height="460" fill={COLORS.muted} />
      <rect x="14" y="18" width="22" height="22" rx="4" fill={COLORS.primary} />
      <rect x="42" y="22" width="60" height="6" rx="2" fill={COLORS.border} />
      <rect x="42" y="32" width="40" height="4" rx="2" fill={COLORS.border} />
      {items.map((y, i) => (
        <g key={i}>
          {i === active && <rect x="10" y={y - 8} width="140" height="22" rx="6" fill={COLORS.accent} />}
          <circle cx="24" cy={y + 3} r="4" fill={i === active ? COLORS.primary : COLORS.border} />
          <rect x="36" y={y} width="90" height="6" rx="2" fill={i === active ? COLORS.primary : COLORS.border} />
        </g>
      ))}
      {/* header */}
      <rect x="160" y="0" width="640" height="48" fill={COLORS.card} />
      <line x1="160" y1="48" x2="800" y2="48" stroke={COLORS.border} />
      <rect x="180" y="18" width="120" height="6" rx="2" fill={COLORS.border} />
      <rect x="180" y="28" width="80" height="4" rx="2" fill={COLORS.border} />
      <circle cx="760" cy="24" r="10" fill={COLORS.muted} stroke={COLORS.border} />
      <circle cx="730" cy="24" r="8" fill={COLORS.muted} stroke={COLORS.border} />
    </>
  );
}

const card = (x: number, y: number, w: number, h: number) => (
  <rect x={x} y={y} width={w} height={h} rx="8" fill={COLORS.card} stroke={COLORS.border} />
);
const bar = (x: number, y: number, w: number, h = 6, color = COLORS.border) => (
  <rect x={x} y={y} width={w} height={h} rx="2" fill={color} />
);

export function LoginMockup() {
  return (
    <Frame label="Экран входа">
      <rect x="0" y="0" width="800" height="460" fill={COLORS.muted} />
      {card(260, 80, 280, 320)}
      <circle cx="400" cy="130" r="22" fill={COLORS.primary} />
      {bar(330, 170, 140, 8, COLORS.primary)}
      {bar(310, 188, 180)}
      {bar(290, 230, 50)}
      <rect x="290" y="242" width="220" height="26" rx="4" fill={COLORS.muted} stroke={COLORS.border} />
      {bar(290, 280, 50)}
      <rect x="290" y="292" width="220" height="26" rx="4" fill={COLORS.muted} stroke={COLORS.border} />
      {bar(290, 332, 80)}
      {bar(430, 332, 80)}
      <rect x="290" y="350" width="220" height="28" rx="6" fill={COLORS.primary} />
    </Frame>
  );
}

export function ProfileMockup() {
  return (
    <Frame label="Мой профиль">
      <Chrome active={0} />
      {bar(180, 70, 140, 10, COLORS.primary)}
      {bar(180, 86, 220)}
      {card(180, 110, 200, 280)}
      <circle cx="280" cy="170" r="30" fill={COLORS.muted} stroke={COLORS.border} />
      {bar(220, 215, 120)}
      {bar(230, 230, 100)}
      <rect x="240" y="248" width="80" height="16" rx="8" fill={COLORS.accent} stroke={COLORS.border} />
      {bar(200, 290, 160)}
      {bar(200, 308, 160)}
      {bar(200, 326, 160)}
      {card(395, 110, 390, 130)}
      {bar(410, 124, 100, 8, COLORS.primary)}
      {bar(410, 148, 200)}
      {bar(410, 164, 180)}
      {bar(410, 180, 220)}
      {card(395, 250, 390, 140)}
      {bar(410, 264, 100, 8, COLORS.primary)}
      {bar(410, 288, 220)}
      {bar(410, 304, 200)}
      {bar(410, 320, 240)}
    </Frame>
  );
}

export function ScheduleMockup() {
  return (
    <Frame label="Расписание">
      <Chrome active={1} />
      {bar(180, 70, 130, 10, COLORS.primary)}
      {card(180, 100, 400, 290)}
      {bar(196, 116, 80, 8, COLORS.primary)}
      {[0, 1, 2, 3, 4, 5, 6].map((c) =>
        [0, 1, 2, 3, 4].map((r) => (
          <g key={`${c}-${r}`}>
            <rect x={196 + c * 52} y={140 + r * 28} width="48" height="24" rx="3" fill={COLORS.muted} stroke={COLORS.border} />
            {(c + r) % 3 === 0 && <rect x={198 + c * 52} y={158 + r * 28} width="44" height="4" rx="2" fill={COLORS.primary} />}
          </g>
        ))
      )}
      {card(595, 100, 190, 90)}
      {bar(610, 116, 60, 8, COLORS.primary)}
      {bar(610, 138, 120)}
      {bar(610, 154, 100)}
      {card(595, 200, 190, 90)}
      {bar(610, 216, 80, 8, COLORS.primary)}
      {bar(610, 238, 140)}
      {bar(610, 254, 110)}
      {card(595, 300, 190, 90)}
      {bar(610, 316, 90, 8, COLORS.primary)}
      {bar(610, 338, 130)}
      {bar(610, 354, 120)}
    </Frame>
  );
}

export function AttendanceMockup() {
  return (
    <Frame label="Посещаемость">
      <Chrome active={2} />
      {bar(180, 70, 140, 10, COLORS.primary)}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          {card(180 + i * 155, 100, 145, 60)}
          {bar(196 + i * 155, 116, 60)}
          {bar(196 + i * 155, 132, 80, 10, COLORS.primary)}
        </g>
      ))}
      {card(180, 180, 400, 200)}
      {bar(196, 196, 120, 8, COLORS.primary)}
      {[40, 70, 55, 90, 65, 30, 80].map((h, i) => (
        <rect key={i} x={210 + i * 50} y={350 - h * 2} width="34" height={h * 2} rx="3" fill={COLORS.primary} />
      ))}
      {card(595, 180, 190, 200)}
      {bar(610, 196, 80, 8, COLORS.primary)}
      {[230, 260, 290, 320].map((y) => (
        <g key={y}>
          <circle cx="620" cy={y} r="5" fill={COLORS.primary} />
          {bar(635, y - 3, 120)}
        </g>
      ))}
    </Frame>
  );
}

export function DepartmentMockup() {
  return (
    <Frame label="Мой отдел">
      <Chrome active={3} />
      {bar(180, 70, 140, 10, COLORS.primary)}
      {card(180, 100, 400, 140)}
      {bar(196, 116, 100, 8, COLORS.primary)}
      {bar(196, 140, 320)}
      {bar(196, 158, 280)}
      {bar(196, 178, 300)}
      {card(595, 100, 190, 140)}
      {bar(610, 116, 80, 8, COLORS.primary)}
      <circle cx="640" cy="170" r="18" fill={COLORS.muted} stroke={COLORS.border} />
      {bar(670, 162, 100)}
      {bar(670, 176, 80)}
      {card(180, 260, 605, 130)}
      {bar(196, 274, 100, 8, COLORS.primary)}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={196 + i * 145} y={296} width="135" height="80" rx="6" fill={COLORS.muted} stroke={COLORS.border} />
          <circle cx={216 + i * 145} cy="320" r="10" fill={COLORS.card} stroke={COLORS.border} />
          {bar(232 + i * 145, 314, 80)}
          {bar(232 + i * 145, 326, 60)}
          {bar(208 + i * 145, 350, 100)}
        </g>
      ))}
    </Frame>
  );
}

export function OrgMockup() {
  return (
    <Frame label="Оргструктура">
      <Chrome active={4} />
      {bar(180, 70, 140, 10, COLORS.primary)}
      <rect x="430" y="100" width="120" height="40" rx="6" fill={COLORS.primary} />
      <line x1="490" y1="140" x2="490" y2="170" stroke={COLORS.border} strokeWidth="2" />
      <line x1="240" y1="170" x2="740" y2="170" stroke={COLORS.border} strokeWidth="2" />
      {[240, 410, 570, 740].map((x, i) => (
        <g key={i}>
          <line x1={x} y1="170" x2={x} y2="200" stroke={COLORS.border} strokeWidth="2" />
          <rect x={x - 70} y="200" width="140" height="70" rx="6" fill={COLORS.card} stroke={COLORS.border} />
          {bar(x - 55, 215, 100, 8, COLORS.primary)}
          {bar(x - 55, 235, 110)}
          {bar(x - 55, 250, 80)}
        </g>
      ))}
      {card(180, 300, 605, 90)}
      {bar(196, 316, 100, 8, COLORS.primary)}
      {bar(196, 338, 580)}
      {bar(196, 354, 480)}
      {bar(196, 370, 540)}
    </Frame>
  );
}

export function AssistantMockup() {
  return (
    <Frame label="AI Ассистент">
      <Chrome active={6} />
      {bar(180, 70, 140, 10, COLORS.primary)}
      {bar(180, 86, 220)}
      {/* chat area */}
      {card(180, 108, 605, 300)}
      {/* assistant bubble */}
      <rect x="196" y="124" width="22" height="22" rx="4" fill={COLORS.accent} stroke={COLORS.border} />
      <circle cx="207" cy="135" r="5" fill={COLORS.primary} />
      {card(226, 122, 260, 46)}
      {bar(238, 134, 180)}
      {bar(238, 150, 140)}
      {/* user bubble */}
      <rect x="566" y="186" width="22" height="22" rx="4" fill={COLORS.muted} stroke={COLORS.border} />
      <rect x="306" y="184" width="252" height="32" rx="8" fill={COLORS.primary} />
      {/* assistant reply with attachment */}
      <rect x="196" y="234" width="22" height="22" rx="4" fill={COLORS.accent} stroke={COLORS.border} />
      <circle cx="207" cy="245" r="5" fill={COLORS.primary} />
      {card(226, 232, 300, 50)}
      {bar(238, 244, 200)}
      {bar(238, 260, 160)}
      {card(226, 290, 300, 80)}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="244" cy={308 + i * 22} r="8" fill={COLORS.muted} stroke={COLORS.border} />
          {bar(260, 304 + i * 22, 120)}
          {bar(260, 316 + i * 22, 80)}
        </g>
      ))}
      {/* input bar */}
      <rect x="180" y="416" width="605" height="48" rx="0" fill={COLORS.card} stroke={COLORS.border} />
      <rect x="192" y="428" width="510" height="24" rx="6" fill={COLORS.muted} stroke={COLORS.border} />
      <rect x="714" y="428" width="60" height="24" rx="6" fill={COLORS.primary} />
      {/* suggestion chips */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={192 + i * 92} y={395} width="84" height="16" rx="8" fill={COLORS.muted} stroke={COLORS.border} />
      ))}
    </Frame>
  );
}

export function SettingsMockup() {
  return (
    <Frame label="Настройки">
      <Chrome active={5} />
      {bar(180, 70, 140, 10, COLORS.primary)}
      {card(180, 100, 290, 280)}
      {bar(196, 116, 120, 8, COLORS.primary)}
      {[150, 180, 210, 240, 270, 300, 330].map((y) => (
        <g key={y}>
          {bar(196, y, 100)}
          <rect x="350" y={y - 6} width="100" height="20" rx="4" fill={COLORS.muted} stroke={COLORS.border} />
        </g>
      ))}
      {card(495, 100, 290, 280)}
      {bar(511, 116, 120, 8, COLORS.primary)}
      {[150, 180, 210, 240, 270].map((y) => (
        <g key={y}>
          {bar(511, y, 110)}
          <rect x="730" y={y - 6} width="40" height="20" rx="10" fill={COLORS.primary} />
          <circle cx="760" cy={y + 4} r="7" fill={COLORS.card} />
        </g>
      ))}
    </Frame>
  );
}
