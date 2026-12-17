/**
 * Four decorative floating vector icons positioned around the hero portrait on a white background:
 * Cloud Shield (top-left), AI Lightbulb (top-right), Rocket (bottom-left), Code </> (bottom-right).
 */
export default function FloatingHeroIcons() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* Top-left: Cloud Shield */}
      <div className="absolute left-2 top-4 sm:left-4 sm:top-6">
        <svg
          viewBox="0 0 64 64"
          className="h-12 w-12 drop-shadow-[0_6px_12px_rgba(37,99,235,0.16)] sm:h-14 sm:w-14"
          fill="none"
        >
          <path
            d="M20 44h25a10 10 0 0 0 1.4-19.9A13.5 13.5 0 0 0 20.5 21 11.5 11.5 0 0 0 20 44Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M32.5 26.5 38 28.8v4.5c0 3.7-2.4 6.8-5.5 7.9-3.1-1.1-5.5-4.2-5.5-7.9v-4.5l5.5-2.3Z"
            fill="#2563eb"
            stroke="#1d4ed8"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Top-right: AI Lightbulb */}
      <div className="absolute right-2 top-2 sm:right-4 sm:top-4">
        <svg
          viewBox="0 0 64 64"
          className="h-12 w-12 drop-shadow-[0_6px_12px_rgba(37,99,235,0.16)] sm:h-14 sm:w-14"
          fill="none"
        >
          <path
            d="M32 6v5M14 14l3.5 3.5M50 14l-3.5 3.5M8 29h5M51 29h5"
            stroke="#2563eb"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M23 37.5c-2.5-2.2-4-5.3-4-8.8a13 13 0 1 1 26 0c0 3.5-1.5 6.6-4 8.8-1.4 1.3-2.2 3-2.4 4.8H25.4c-.2-1.8-1-3.5-2.4-4.8Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M27 46.5h10M28.5 51h7"
            stroke="#0f172a"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <text
            x="32"
            y="32.5"
            textAnchor="middle"
            fill="#0f172a"
            fontSize="11"
            fontWeight="800"
            fontFamily="ui-monospace, monospace"
          >
            AI
          </text>
        </svg>
      </div>

      {/* Bottom-left: Rocket */}
      <div className="absolute bottom-8 left-2 sm:bottom-10 sm:left-4">
        <svg
          viewBox="0 0 64 64"
          className="h-12 w-12 drop-shadow-[0_6px_12px_rgba(37,99,235,0.16)] sm:h-14 sm:w-14"
          fill="none"
        >
          <path
            d="M44 16c-9.5.8-17.8 6-22.5 14l12.5 12.5c8-4.7 13.2-13 14-22.5a4 4 0 0 0-4-4Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="36" cy="28" r="3.5" fill="#2563eb" stroke="#0f172a" strokeWidth="1.6" />
          <path
            d="M21.5 30 14 33l4.5 4.5M34 42.5 31 50l-4.5-4.5"
            stroke="#2563eb"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 44c-3.5 1.2-6 4.2-6.5 7.5 3.3-.5 6.3-3 7.5-6.5"
            fill="#f59e0b"
            stroke="#d97706"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Bottom-right: Code </> */}
      <div className="absolute bottom-8 right-2 sm:bottom-10 sm:right-4">
        <svg
          viewBox="0 0 64 64"
          className="h-12 w-12 drop-shadow-[0_6px_12px_rgba(37,99,235,0.16)] sm:h-14 sm:w-14"
          fill="none"
        >
          <rect
            x="10"
            y="18"
            width="42"
            height="30"
            rx="8"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="2.5"
          />
          <path
            d="M24 28.5 18.5 33 24 37.5M38 28.5 43.5 33 38 37.5M33 26.5l-4 13"
            stroke="#2563eb"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M52 11l1.5 3.5L57 16l-3.5 1.5L52 21l-1.5-3.5L47 16l3.5-1.5L52 11Z"
            fill="#f59e0b"
          />
        </svg>
      </div>
    </div>
  )
}
