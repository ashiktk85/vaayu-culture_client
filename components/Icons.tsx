/** Single SVG sprite, rendered once in the layout. Use <Icon name="..." /> anywhere. */
export function IconSprite() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <symbol id="peak" viewBox="0 0 48 32">
        <path d="M2 30 17 8l6 8 5-6 18 20H2Z" fill="currentColor" />
        <path d="m17 8 4 6-3 2-3-2Z" fill="#f1ebe4" opacity=".9" />
      </symbol>
      <symbol id="arrow" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="home" viewBox="0 0 24 24"><path d="m3 11 9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></symbol>
      <symbol id="culture" viewBox="0 0 24 24"><path d="M12 3c3 3 3 6 0 9-3-3-3-6 0-9Zm0 9c3 3 3 6 0 9m-6-6c3 0 6 1 6 6m6-6c-3 0-6 1-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="food" viewBox="0 0 24 24"><path d="M7 3v8a2 2 0 0 0 2 2v8m0-18v5M5 3v5m4-5v5M17 21V3c-2 1-3 4-3 8h3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="trail" viewBox="0 0 24 24"><path d="m3 20 6-11 4 6 2-3 6 8Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><circle cx="17" cy="6" r="2" fill="none" stroke="currentColor" strokeWidth="1.6" /></symbol>
      <symbol id="check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
      <symbol id="wa" viewBox="0 0 24 24"><path d="M4 20l1.2-4A8 8 0 1 1 8 18.8L4 20Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-1.9-1.3-2.3-2.3l.8-1-1-2Z" fill="currentColor" /></symbol>
    </svg>
  );
}

export function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <use href={`#${name}`} />
    </svg>
  );
}
