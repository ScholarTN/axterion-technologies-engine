/** Axterion mark and wordmark. */
export default function Logo() {
  return (
    <span className="logo">
      <svg className="logo__mark" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 4 60 60H46L32 28 18 60H4L32 4Z" fill="currentColor" />
        <path d="M32 26 41 60h-6l-3-14-3 14h-6l9-34Z" fill="#1166FF" />
      </svg>
      <span className="logo__word">AXTERION</span>
    </span>
  );
}
