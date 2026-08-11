/** Reusable button. Renders an <a> when `href` is given, otherwise a <button>. */
export default function Button({
  children,
  href,
  variant = "primary",
  withArrow = false,
  ...rest
}) {
  const className = `btn btn--${variant}`;
  const content = (
    <>
      {children}
      {withArrow && (
        <svg className="btn-arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )}
    </>
  );

  if (href) {
    return (
      <a className={className} href={href} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button className={className} type="button" {...rest}>
      {content}
    </button>
  );
}
