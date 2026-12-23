/**
 * The Axterion mark at architectural scale, used as the site's one large graphic.
 * The outer form is split at the apex so the two faces catch light differently.
 */
export default function Monument({ className = "" }) {
  return (
    <svg className={`monument ${className}`.trim()} viewBox="4 4 56 56" aria-hidden="true">
      <path className="monument__left" d="M32 4V28L18 60H4Z" />
      <path className="monument__right" d="M32 4 60 60H46L32 28Z" />
      <path className="monument__core" d="M32 26 41 60h-6l-3-14-3 14h-6l9-34Z" />
    </svg>
  );
}
