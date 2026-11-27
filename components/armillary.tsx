export function Armillary() {
  return (
    <svg className="armillary" viewBox="0 0 420 415" aria-hidden="true" focusable="false" fill="none">
      <defs>
        <linearGradient id="armillary-brass" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#775f3c" />
          <stop offset=".48" stopColor="#e4c68d" />
          <stop offset="1" stopColor="#98794d" />
        </linearGradient>
        <radialGradient id="armillary-globe" cx=".35" cy=".26" r=".78">
          <stop stopColor="#e3c38a" />
          <stop offset=".66" stopColor="#a38250" />
          <stop offset="1" stopColor="#493a27" />
        </radialGradient>
      </defs>
      <g stroke="url(#armillary-brass)" strokeWidth="1.6">
        <path d="M210 296v49m-10-49v49m20-49v49M185 352q25 13 50 0l-7-8q-18 7-36 0z" />
        <path d="M186 351q-8 10-27 17v11c0 16 102 16 102 0v-11q-19-7-27-17" />
        <path d="M159 368c0 15 102 15 102 0" />
        <path d="M159 374c0 15 102 15 102 0" opacity=".55" />
        <ellipse cx="210" cy="386" rx="69" ry="12" />
      </g>
      <g transform="rotate(-24 210 169)">
        <g stroke="#826942" strokeWidth="3">
          <ellipse cx="210" cy="169" rx="142" ry="57" />
          <ellipse cx="210" cy="169" rx="69" ry="133" transform="rotate(37 210 169)" />
          <ellipse cx="210" cy="169" rx="69" ry="133" transform="rotate(-37 210 169)" />
        </g>
        <path d="M210 21v296" stroke="#a38453" strokeWidth="3" />
        <path d="M209.5 21v296" stroke="#dbb87d" strokeWidth=".7" />
        <g fill="#b5945e" stroke="#e1bd80" strokeWidth="1.4">
          <circle cx="210" cy="20" r="5" />
          <circle cx="210" cy="318" r="5" />
        </g>
        <circle cx="210" cy="169" r="30" fill="url(#armillary-globe)" stroke="#dbb87d" strokeWidth="1.5" />
        <g stroke="#60492d" strokeWidth=".9" opacity=".8">
          <ellipse cx="210" cy="169" rx="13" ry="30" />
          <path d="M181 169q29 13 58 0M186 186q24 9 48 0M186 153q24 9 48 0" />
        </g>
        <g stroke="url(#armillary-brass)" strokeWidth="3.6">
          <path d="M68 169a142 57 0 0 0 284 0" />
          <path d="M210 36a69 133 0 0 1 0 266" transform="rotate(37 210 169)" />
          <path d="M210 36a69 133 0 0 0 0 266" transform="rotate(-37 210 169)" />
        </g>
        <g stroke="#efcf96" strokeWidth=".7" opacity=".65">
          <path d="M69 174a142 57 0 0 0 282 0" />
          <path d="M214 36a69 133 0 0 1 0 266" transform="rotate(37 210 169)" />
          <path d="M206 36a69 133 0 0 0 0 266" transform="rotate(-37 210 169)" />
        </g>
      </g>
    </svg>
  );
}
