/* ==========================================================================
   YourTPO ICS Calendar Export Service (FR-13)
   ========================================================================== */

window.YourTPO = window.YourTPO || {};

window.YourTPO.generateICS = function (events) {
  const pad = (n) => String(n).padStart(2, '0');
  const toICSDate = (iso) => {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '20261220T100000Z';
    return (
      d.getUTCFullYear() +
      pad(d.getUTCMonth() + 1) +
      pad(d.getUTCDate()) +
      'T' +
      pad(d.getUTCHours()) +
      pad(d.getUTCMinutes()) +
      '00Z'
    );
  };

  const escapeICS = (str) =>
    String(str || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//YourTPO//NIT Hamirpur Placement Calendar//EN',
    'CALSCALE:GREGORIAN'
  ];

  (events || []).forEach((ev, idx) => {
    const start = toICSDate(ev.date);
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:yourtpo-${idx}-${Date.now()}@nith.ac.in`);
    lines.push(`DTSTAMP:${toICSDate(new Date().toISOString())}`);
    lines.push(`DTSTART:${start}`);
    lines.push(`DTEND:${start}`);
    lines.push(`SUMMARY:${escapeICS(ev.title)}`);
    lines.push(`DESCRIPTION:${escapeICS(ev.description || 'YourTPO Campus Placement Event')}`);
    if (ev.location) lines.push(`LOCATION:${escapeICS(ev.location)}`);
    lines.push('END:VEVENT');
  });

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
};
