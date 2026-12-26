export function AccommodationIllustration() {
  return (
    <svg
      className="accommodation-illustration"
      viewBox="-15 0 390 330"
      role="img"
      aria-label="A student home with spaces to rest, study, cook and live"
    >
      <circle cx="180" cy="147" r="119" fill="#e8e5da" />
      <circle cx="180" cy="147" r="135" fill="none" stroke="#c9c6ba" strokeDasharray="3 6" />

      <g className="house-structure">
        <path d="M98 114 L180 45 L262 114 V247 H98 Z" fill="#fffaf1" stroke="#11162b" strokeWidth="2.5" />
        <path d="M98 119 H262 M98 180 H262 M180 119 V247" stroke="#11162b" strokeWidth="2" />
        <path d="M85 247 H275" stroke="#11162b" strokeWidth="3" strokeLinecap="round" />
      </g>

      <g className="house-roof">
        <path d="M226 82 V44 H244 V97" fill="#eebda8" stroke="#11162b" strokeWidth="2.5" />
        <path d="M79 118 L180 31 L281 118 L270 130 L180 53 L90 130 Z" fill="#11162b" />
        <circle cx="180" cy="86" r="14" fill="#f0c4ae" stroke="#11162b" strokeWidth="2" />
        <path d="M166 86 H194 M180 72 V100" stroke="#11162b" strokeWidth="1.5" />
      </g>

      <g className="house-rest" stroke="#11162b" strokeWidth="2" strokeLinejoin="round">
        <rect x="112" y="132" width="55" height="32" rx="3" fill="#d4e7ae" />
        <rect x="116" y="136" width="18" height="12" rx="3" fill="#fffaf1" />
        <path d="M112 151 H167 M112 164 V170 M167 164 V170" fill="none" />
      </g>

      <g className="house-study" stroke="#11162b" strokeWidth="2">
        <rect x="204" y="129" width="32" height="23" rx="2" fill="#eebda8" />
        <path d="M220 152 V159 M212 159 H228 M193 161 H250 M198 161 V173 M245 161 V173" fill="none" />
      </g>

      <g className="house-cook" stroke="#11162b" strokeWidth="2">
        <rect x="112" y="200" width="55" height="35" rx="3" fill="#e0e3eb" />
        <circle cx="126" cy="210" r="6" fill="#fffaf1" />
        <circle cx="153" cy="210" r="6" fill="#fffaf1" />
        <path d="M112 221 H167 M124 228 H155" fill="none" />
      </g>

      <g className="house-live" stroke="#11162b" strokeWidth="2">
        <rect x="199" y="198" width="43" height="27" rx="6" fill="#d4e7ae" />
        <rect x="192" y="212" width="57" height="20" rx="5" fill="#d4e7ae" />
        <path d="M199 232 V238 M242 232 V238 M220 213 V231" fill="none" />
      </g>

      <g className="house-labels">
        <g stroke="#92948d" strokeDasharray="3 4" fill="none">
          <path d="M98 148 H24 V125 M262 148 H336 V125 M98 218 H47 V239 M262 218 H312 V239" />
        </g>
        <g fill="#11162b" fontSize="11" fontWeight="700" letterSpacing="1.5" textAnchor="middle">
          <text x="24" y="116">REST</text>
          <text x="336" y="116">STUDY</text>
          <text x="47" y="252">COOK</text>
          <text x="312" y="252">LIVE</text>
        </g>
        <path d="M165 293 H195" stroke="#f46b49" strokeWidth="3" strokeLinecap="round" />
        <text x="180" y="315" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="2.5" fill="#11162b">MORE THAN A ROOM.</text>
      </g>
    </svg>
  );
}
