import type { Day } from "@/lib/activity";

/** Grouped daily columns, with a tooltip per day and the same numbers as a table. */
export default function ActivityChart({ days }: { days: Day[] }) {
  const peak = Math.max(...days.flatMap((day) => [day.messages, day.signups]));
  const max = Math.max(2, Math.ceil(peak / 2) * 2); // even, so the middle gridline is a whole number
  const height = (value: number) => ({ height: value ? `max(4px, ${(value / max) * 100}%)` : 0 });

  return (
    <>
      <div className="chart">
        <div className="axis" aria-hidden="true"><span>{max}</span><span>{max / 2}</span><span>0</span></div>
        <div className="plot">
          {days.map((day) => (
            <div key={day.key} className="day" tabIndex={0} role="img" aria-label={`${day.label}: ${day.messages} messages, ${day.signups} sign-ups`}>
              <div className="bar" style={height(day.messages)} />
              <div className="bar b" style={height(day.signups)} />
              <div className="tip" aria-hidden="true"><b>{day.label}</b><br />Messages: {day.messages}<br />Sign-ups: {day.signups}</div>
            </div>
          ))}
        </div>
        <div className="ticks" aria-hidden="true"><span>{days[0].label}</span><span>{days[Math.floor(days.length / 2)].label}</span><span>Today</span></div>
      </div>
      <details className="chart-table">
        <summary>View as table</summary>
        <div className="table-scroll">
          <table>
            <thead><tr><th>Day</th><th>Messages</th><th>Sign-ups</th></tr></thead>
            <tbody>
              {days.map((day) => <tr key={day.key}><td>{day.label}</td><td>{day.messages}</td><td>{day.signups}</td></tr>)}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
