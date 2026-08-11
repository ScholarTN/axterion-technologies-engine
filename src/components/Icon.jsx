/** Simple line icons used by the industry cards. */
const paths = {
  route: "M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm14-10a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM7 17h6a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h4",
  shield: "M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z",
  pulse: "M3 12h4l2-5 3 10 2-5h7",
  cart: "M3 4h2l2.4 10.4A2 2 0 0 0 9.4 16h7.6a2 2 0 0 0 2-1.6L20 8H6M9 20h.01M17 20h.01",
  rocket: "M12 3c3.5 2 5.5 5.5 5.5 9.5L12 19l-5.5-6.5C6.5 8.5 8.5 5 12 3Zm0 7.5v.01M8 18l-2 3M16 18l2 3",
  building: "M4 21V6l7-3v18M11 21h9V10l-9-3M7 10h1M7 14h1M15 12h1M15 16h1",
};

export default function Icon({ name, size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] || paths.building} />
    </svg>
  );
}
