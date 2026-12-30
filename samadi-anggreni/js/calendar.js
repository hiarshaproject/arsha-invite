/**
 * ============================================================================
 * ADD TO CALENDAR HELPER (.ics download & Google Calendar URL)
 * Kompatibel dengan Apple Calendar (iOS/macOS), Google Calendar & Outlook.
 * ============================================================================
 */

window.WeddingCalendar = (function () {
  function toUtcStamp(isoString) {
    const d = new Date(isoString);
    return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  }

  function escapeIcs(str) {
    return String(str || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  function buildGoogleUrl(ev) {
    const start = toUtcStamp(ev.startISO);
    const end = toUtcStamp(ev.endISO);
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: ev.calendarTitle || ev.title,
      dates: `${start}/${end}`,
      details: ev.calendarDetails || '',
      location: `${ev.venue}, ${ev.address}`
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function downloadIcs(ev) {
    const uid = `${ev.id}-${Date.now()}@balineseluxurywedding`;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Modern Balinese Luxury Wedding//ID',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${toUtcStamp(new Date().toISOString())}`,
      `DTSTART:${toUtcStamp(ev.startISO)}`,
      `DTEND:${toUtcStamp(ev.endISO)}`,
      `SUMMARY:${escapeIcs(ev.calendarTitle || ev.title)}`,
      `DESCRIPTION:${escapeIcs(ev.calendarDetails || '')}`,
      `LOCATION:${escapeIcs(`${ev.venue}, ${ev.address}`)}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `raka-ayunda-${ev.id}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return {
    buildGoogleUrl,
    downloadIcs
  };
})();
