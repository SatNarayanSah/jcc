const TIME_ZONE = 'Asia/Kathmandu';
const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: TIME_ZONE });
const dayTime = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: TIME_ZONE,
});

export const formatDate = (iso: string) => day.format(new Date(iso));
export const formatDateTime = (iso: string) => dayTime.format(new Date(iso));

// Nepal is UTC+05:45 all year, so the offset is constant.
const OFFSET_MS = (5 * 60 + 45) * 60_000;
export const toNepalInput = (iso: string) => new Date(Date.parse(iso) + OFFSET_MS).toISOString().slice(0, 16);
export const fromNepalInput = (value: string) => `${value}:00+05:45`;
