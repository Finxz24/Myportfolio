import { useEffect, useMemo, useState } from 'react';

const USERNAME = 'Finxz24';
const YEAR_OPTIONS = [
  { value: 'last', label: 'Last Year' },
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatActivityDate(dateStr) {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function buildWeeks(contributions) {
  if (!contributions.length) return [];

  const firstDay = new Date(`${contributions[0].date}T00:00:00`).getDay();
  const padded = [...Array(firstDay).fill(null), ...contributions];
  const weeks = [];

  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  return weeks;
}

export default function GitHubActivity() {
  const [year, setYear] = useState('last');
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('loading');
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setHovered(null);

    fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=${year}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load GitHub activity');
        return res.json();
      })
      .then((json) => {
        setData(json);
        setStatus('ready');
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, [year]);

  const weeks = useMemo(
    () => buildWeeks(data?.contributions || []),
    [data]
  );

  const monthLabels = useMemo(() => {
    let lastMonth = -1;
    return weeks.map((week) => {
      const firstValid = week.find(Boolean);
      if (!firstValid) return '';
      const month = new Date(`${firstValid.date}T00:00:00`).getMonth();
      if (month !== lastMonth) {
        lastMonth = month;
        return MONTHS[month];
      }
      return '';
    });
  }, [weeks]);

  const totalCount = data?.total
    ? data.total[year === 'last' ? 'lastYear' : year] ?? 0
    : 0;

  return (
    <div className="github-activity">
      <div className="github-activity-header">
        <div>
          <h3 className="github-activity-title">GitHub Activity</h3>
          <p className="github-activity-subtitle">
            {status === 'ready'
              ? `${totalCount} contributions ${year === 'last' ? 'in the last year' : `in ${year}`} · `
              : ''}
            <a href={`https://github.com/${USERNAME}`} target="_blank" rel="noreferrer">
              @{USERNAME} ↗
            </a>
          </p>
        </div>
        <div className="github-year-tabs" role="tablist" aria-label="Select GitHub activity year">
          {YEAR_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={year === opt.value}
              className={`project-tab ${year === opt.value ? 'active' : ''}`}
              onClick={() => setYear(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {status === 'loading' && (
        <p className="github-status">Loading GitHub contributions...</p>
      )}

      {status === 'error' && (
        <p className="github-status">
          Unable to load live contributions right now. View activity directly on{' '}
          <a href={`https://github.com/${USERNAME}`} target="_blank" rel="noreferrer">
            GitHub
          </a>.
        </p>
      )}

      {status === 'ready' && (
        <>
          <div className="github-calendar-scroll">
            <div className="github-calendar">
              <div className="github-months" aria-hidden="true">
                <span className="github-day-spacer" />
                {monthLabels.map((label, idx) => (
                  <span key={idx} className="github-month-label">{label}</span>
                ))}
              </div>
              <div className="github-grid-wrap">
                <div className="github-days" aria-hidden="true">
                  <span></span>
                  <span>Mon</span>
                  <span></span>
                  <span>Wed</span>
                  <span></span>
                  <span>Fri</span>
                  <span></span>
                </div>
                <div className="github-weeks" role="grid" aria-label="GitHub contributions">
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="github-week">
                      {week.map((day, dIdx) =>
                        day ? (
                          <button
                            key={day.date}
                            type="button"
                            className={`github-cell level-${day.level}`}
                            aria-label={`${day.count} contributions on ${formatActivityDate(day.date)}`}
                            onMouseEnter={() => setHovered(day)}
                            onFocus={() => setHovered(day)}
                          />
                        ) : (
                          <span key={`empty-${wIdx}-${dIdx}`} className="github-cell empty" aria-hidden="true" />
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="github-footer">
            <span className="github-tooltip-text" aria-live="polite">
              {hovered
                ? `${hovered.count} ${hovered.count === 1 ? 'contribution' : 'contributions'} on ${formatActivityDate(hovered.date)}`
                : 'Hover or focus any square to inspect daily contributions'}
            </span>
            <div className="github-legend" aria-hidden="true">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span key={lvl} className={`github-cell level-${lvl}`} />
              ))}
              <span>More</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
