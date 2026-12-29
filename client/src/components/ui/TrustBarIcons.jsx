/**
 * Custom brand-matched SVG icons for the Hero Empanelment & Emergency Trust Bar.
 */
export function CghsShieldIcon({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 4L7 7.8V15.1C7 21.1 10.8 26.35 16 28C21.2 26.35 25 21.1 25 15.1V7.8L16 4Z"
        stroke="#1F8E3D"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M11.6 16.1L14.6 19.1L20.6 13.1"
        stroke="#1F8E3D"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function AyushmanLotusIcon({ className = 'h-9 w-9' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 107 105"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* <!-- Background --> */}
      <path
        d="M25 5 H83 Q103 5 103 25 V81 Q103 101 83 101 H24 Q4 101 4 81 V25 Q4 5 25 5Z"
        fill="#F0FAF2"
      />

      {/* <!-- Left orange petal --> */}
      <path
        d="M34.5 36.5
       C39 35.5 47.5 42 51.5 51
       C54 56.5 54 62 53 67
       C43 62 34 52 33.5 43
       C33 40.5 33.5 38 34.5 36.5Z"
        fill="#F47B16"
      />

      {/* <!-- Right orange petal --> */}
      <path
        d="M72 36.5
       C67.5 35.5 59 42 55 51
       C52.5 56.5 52.5 62 53.5 67
       C63.5 62 72.5 52 73 43
       C73.5 40.5 73 38 72 36.5Z"
        fill="#F47B16"
      />

      {/* <!-- Center orange petal --> */}
      <path
        d="M56.5 19.5
       C50 28 45.5 38 45.5 47
       C45.5 55 49 62 53.5 68
       C58.5 62 62.5 54 62.5 46
       C62.5 36 59.5 26 56.5 19.5Z"
        fill="#F47B16"
      />

      {/* <!-- Left green leaf --> */}
      <path
        d="M53.5 69
       C44 61 32 57 20 59
       C15 60 11 62 8 65
       C16 76 27 82 39 83
       C45 84 50 80 53.5 75Z"
        fill="#079B43"
      />

      {/* <!-- Right green leaf --> */}
      <path
        d="M53.5 69
       C63 61 75 57 87 59
       C92 60 96 62 99 65
       C91 76 80 82 68 83
       C62 84 57 80 53.5 75Z"
        fill="#079B43"
      />


      <path
        d="M50 72
       C51.5 69.5 55.5 69.5 57 72
       C57 82 56.5 91 53.5 98
       C50.5 91 50 82 50 72Z"
        fill="#079B43"
      />
    </svg>
  )
}

export function CashlessCardIcon({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="7.5" width="24" height="17" rx="3.2" fill="#1F8E3D" />
      <rect x="4" y="11.2" width="24" height="2.6" fill="#FFFFFF" />
      <rect x="6.8" y="17.2" width="6.5" height="2" rx="1" fill="#FFFFFF" />
      <rect x="6.8" y="20.6" width="4.2" height="1.8" rx="0.9" fill="#FFFFFF" />
      <path
        d="M22.2 16.6V21.8M19.6 19.2H24.8"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function EmergencyAmbulanceIcon({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      {/* Beacon + rays */}
      <rect x="19" y="8" width="2.6" height="2" rx="0.7" fill="#F58220" />
      <path
        d="M20.3 6.2V4.8M17.5 7.2L16.6 6.2M23.1 7.2L24 6.2"
        stroke="#F58220"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Body */}
      <path
        d="M4.2 11.8C4.2 10.8 5 10 6 10H19.4V22.2H4.2V11.8Z"
        fill="#1F8E3D"
      />
      {/* Cab */}
      <path
        d="M19.4 12.6H23.8C24.7 12.6 25.5 13.1 25.9 13.9L27.6 17.3V22.2H19.4V12.6Z"
        fill="#1F8E3D"
      />
      {/* Window */}
      <path d="M20.8 14.1H23.5L24.8 17H20.8V14.1Z" fill="#FFFFFF" />
      {/* White cross */}
      <path
        d="M11.8 13.3V18.9M9 16.1H14.6"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* Wheels */}
      <circle cx="9.6" cy="23.2" r="2.6" fill="#0A2F57" stroke="#FFFFFF" strokeWidth="1.3" />
      <circle cx="23.2" cy="23.2" r="2.6" fill="#0A2F57" stroke="#FFFFFF" strokeWidth="1.3" />
    </svg>
  )
}
