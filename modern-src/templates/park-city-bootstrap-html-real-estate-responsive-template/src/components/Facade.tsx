/* A house front with as many floors as the house has. The windows of the home are lit. */
import type { Home } from '../site.config';

export default function Facade({ home }: { home: Home }) {
  const top = (6 - home.floors) * 34 + 12;
  const height = home.floors * 34 + 6;
  return (
    <svg className="facade" viewBox="0 0 150 226" aria-hidden="true">
      <path className="facade__roof" d={`M8 ${top}L22 ${top - 14}H128L142 ${top}z`} />
      <rect x="12" y={top} width="126" height={height} fill={home.tint} />
      {Array.from({ length: home.floors }, (_, row) => row + 1).map((floor) => Array.from({ length: 4 }, (_, index) => {
        const y = top + height - floor * 34;
        const mine = floor === home.floor && index >= 4 - Math.min(4, home.rooms);
        if (floor === 1 && index === 0) return <path key="door" className="facade__door" d={`M23 ${y + 4}h16v30H23z`} />;
        return <rect key={`${floor}-${index}`} className={mine ? 'facade__mine' : 'facade__pane'} x={23 + index * 29} y={y + 6} width="16" height="20" />;
      }))}
      <path className="facade__ground" d="M0 222h150" />
    </svg>
  );
}
