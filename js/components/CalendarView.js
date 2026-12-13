/* ==========================================================================
   Calendar & Deadlines View (FR-11, FR-12, FR-13)
   Dynamic month navigation + chronological agenda + .ics export
   ========================================================================== */

window.YourTPO = window.YourTPO || {};

window.YourTPO.CalendarView = function CalendarView({
  drives,
  bookmarks,
  onSelectDrive,
  onShowToast
}) {
  const html = htm.bind(React.createElement);
  const { Icon, formatDateTime, generateICS } = window.YourTPO;
  const [onlyBookmarked, setOnlyBookmarked] = React.useState(false);

  // Default to December 2026 (placement season) with prev/next month controls
  const [viewDate, setViewDate] = React.useState(() => new Date(2026, 11, 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthLabel = viewDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));
  const jumpToday = () => setViewDate(new Date(2026, 11, 1));

  const events = React.useMemo(() => {
    const list = [];
    drives.forEach((d) => {
      if (onlyBookmarked && !bookmarks.includes(d.id)) return;
      list.push({
        id: `${d.id}-deadline`,
        drive: d,
        date: d.deadline,
        kind: 'Deadline',
        title: `${d.company.name} — Apply Deadline`,
        location: 'Online Portal',
        description: `${d.type} drive application deadline on YourTPO.`
      });
      (d.rounds || []).forEach((r) => {
        list.push({
          id: `${d.id}-r${r.orderNo}`,
          drive: d,
          date: r.startAt,
          kind: r.type.includes('Assessment') || r.type.includes('Test') ? 'OA' : 'Interview',
          title: `${d.company.name} — ${r.type}`,
          location: r.venueOrLink,
          description: `${r.mode} (${r.duration}) • ${r.topics}`
        });
      });
    });
    return list.sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [drives, bookmarks, onlyBookmarked]);

  const handleExportICS = () => {
    if (events.length === 0) {
      onShowToast('No events to export.');
      return;
    }
    const ics = generateICS(events);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'YourTPO_NITH_Schedule.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onShowToast(`Exported ${events.length} events to YourTPO_NITH_Schedule.ics`);
  };

  // Dynamic calendar grid for any month/year
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calCells = [];
  for (let i = 0; i < firstDayOfWeek; i++) calCells.push({ day: null });
  for (let d = 1; d <= daysInMonth; d++) {
    const dayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dayEvents = events.filter((ev) => ev.date && ev.date.startsWith(dayStr));
    calCells.push({ day: d, dayStr, dayEvents });
  }

  const badgeStyleForKind = (kind) => {
    if (kind === 'Deadline') return { bg: 'var(--accent-terracotta-tint)', color: 'var(--accent-terracotta)', border: 'var(--accent-terracotta-border)' };
    if (kind === 'OA') return { bg: 'var(--brand-pine-tint)', color: 'var(--brand-pine)', border: 'var(--brand-pine-border)' };
    return { bg: 'var(--status-warning-bg)', color: 'var(--status-warning-text)', border: 'var(--status-warning-border)' };
  };

  return html`
    <div>
      <div class="editorial-banner">
        <div>
          <div class="editorial-kicker">Placement Calendar • ${monthLabel}</div>
          <h1 class="editorial-title">OAs, Interviews & Deadlines</h1>
          <p class="editorial-subtitle">
            Every verified assessment slot and application cutoff in one chronological schedule. Export directly to Google Calendar or Apple Calendar.
          </p>
        </div>
        <div style=${{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style=${{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
            <button class="btn btn-sm btn-outline" onClick=${prevMonth} aria-label="Previous Month">Prev</button>
            <button class="btn btn-sm btn-ghost" onClick=${jumpToday}>Dec 2026</button>
            <button class="btn btn-sm btn-outline" onClick=${nextMonth} aria-label="Next Month">Next</button>
          </div>
          <button
            class="btn ${onlyBookmarked ? 'btn-primary' : 'btn-outline'}"
            onClick=${() => setOnlyBookmarked(!onlyBookmarked)}
          >
            <${Icon} name="bookmark" size=${15} className=${onlyBookmarked ? 'filled' : ''} />
            ${onlyBookmarked ? 'Showing Bookmarked Only' : 'Filter: Bookmarked Only'}
          </button>
          <button class="btn btn-primary" onClick=${handleExportICS}>
            <${Icon} name="download" size=${15} /> Export .ics (Google Calendar)
          </button>
        </div>
      </div>

      <!-- Month Grid (Desktop) -->
      <div class="calendar-grid" style=${{ marginBottom: '28px' }}>
        ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => html`
          <div key=${day} class="cal-day-header">${day}</div>
        `)}
        ${calCells.map((cell, idx) => html`
          <div key=${idx} class="cal-cell ${cell.day ? '' : 'muted'}">
            ${cell.day && html`
              <div class="mono" style=${{ fontSize: '0.78rem', fontWeight: cell.dayStr === '2026-12-13' ? 700 : 500, color: cell.dayStr === '2026-12-13' ? 'var(--accent-terracotta)' : 'var(--text-secondary)' }}>
                ${cell.day} ${cell.dayStr === '2026-12-13' ? '• Today' : ''}
              </div>
              ${cell.dayEvents.map((ev) => {
                const st = badgeStyleForKind(ev.kind);
                return html`
                  <div
                    key=${ev.id}
                    class="cal-event-pill"
                    style=${{ background: st.bg, color: st.color, borderColor: st.border }}
                    title=${ev.title}
                    onClick=${() => onSelectDrive(ev.drive)}
                  >
                    ${ev.kind}: ${ev.drive.company.name}
                  </div>
                `;
              })}
            `}
          </div>
        `)}
      </div>

      <!-- Chronological Agenda List (Mobile + Desktop) -->
      <div class="section-card">
        <div class="section-heading">
          <span>Upcoming Chronological Agenda</span>
          <span class="mono" style=${{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>${events.length} events</span>
        </div>
        ${events.length === 0 ? html`
          <p style=${{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>No events match your current filter. Bookmark drives to track them here.</p>
        ` : html`
          <div style=${{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            ${events.map((ev) => html`
              <div
                key=${ev.id}
                onClick=${() => onSelectDrive(ev.drive)}
                style=${{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '12px 14px',
                  background: 'var(--bg-paper)',
                  border: '1px solid var(--border-hairline)',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer'
                }}
              >
                <div style=${{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span class="badge ${ev.kind === 'Deadline' ? 'badge-updated' : ev.kind === 'OA' ? 'badge-info' : 'badge-warning'}">${ev.kind}</span>
                  <div>
                    <div style=${{ fontWeight: 700, fontSize: '0.9rem' }}>${ev.title}</div>
                    <div style=${{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>${ev.location} • ${ev.description}</div>
                  </div>
                </div>
                <div class="mono" style=${{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  ${formatDateTime(ev.date)}
                </div>
              </div>
            `)}
          </div>
        `}
      </div>
    </div>
  `;
};
