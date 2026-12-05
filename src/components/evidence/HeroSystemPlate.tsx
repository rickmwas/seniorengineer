export function HeroSystemPlate({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 300"
      role="img"
      aria-label="System architecture overview showing client surfaces, offline sync and payment state engines, and security boundaries"
      className={className}
    >
      <defs>
        <marker
          id="hero-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(255,255,255,0.45)" />
        </marker>
      </defs>

      {/* Outer system frame */}
      <rect
        x="8"
        y="8"
        width="444"
        height="284"
        rx="10"
        fill="#0e0f12"
        stroke="rgba(255, 255, 255, 0.1)"
      />
      <text
        x="24"
        y="32"
        fill="#666b74"
        fontSize="10"
        fontFamily="monospace"
        letterSpacing="1.5"
      >
        SYSTEMS OVERVIEW · PRODUCTION &amp; PROTOTYPE BOUNDARIES
      </text>

      {/* Column 1: Client Surfaces */}
      <rect
        x="24"
        y="52"
        width="126"
        height="64"
        rx="6"
        fill="#15161a"
        stroke="rgba(255, 255, 255, 0.14)"
      />
      <text x="36" y="77" fill="#f5f5f7" fontSize="12.5" fontWeight="500">
        Health Surfaces
      </text>
      <text x="36" y="96" fill="#8a8f98" fontSize="10.5">
        Mother &amp; Clinic apps
      </text>

      <rect
        x="24"
        y="130"
        width="126"
        height="64"
        rx="6"
        fill="#15161a"
        stroke="rgba(255, 255, 255, 0.14)"
      />
      <text x="36" y="155" fill="#f5f5f7" fontSize="12.5" fontWeight="500">
        Field &amp; Mobile
      </text>
      <text x="36" y="174" fill="#8a8f98" fontSize="10.5">
        Agri &amp; timetable UI
      </text>

      <rect
        x="24"
        y="208"
        width="126"
        height="64"
        rx="6"
        fill="#15161a"
        stroke="rgba(255, 255, 255, 0.14)"
      />
      <text x="36" y="233" fill="#f5f5f7" fontSize="12.5" fontWeight="500">
        Tenant Checkout
      </text>
      <text x="36" y="252" fill="#8a8f98" fontSize="10.5">
        STK push &amp; webhooks
      </text>

      {/* Arrows to Core */}
      <line
        x1="150"
        y1="84"
        x2="192"
        y2="112"
        stroke="rgba(255, 255, 255, 0.3)"
        strokeWidth="1.25"
        markerEnd="url(#hero-arrow)"
      />
      <line
        x1="150"
        y1="162"
        x2="192"
        y2="162"
        stroke="rgba(255, 255, 255, 0.3)"
        strokeWidth="1.25"
        markerEnd="url(#hero-arrow)"
      />
      <line
        x1="150"
        y1="240"
        x2="192"
        y2="212"
        stroke="rgba(255, 255, 255, 0.3)"
        strokeWidth="1.25"
        markerEnd="url(#hero-arrow)"
      />

      {/* Column 2: Reliability & State Core */}
      <rect
        x="196"
        y="76"
        width="124"
        height="172"
        rx="8"
        fill="#1c1e24"
        stroke="rgba(255, 255, 255, 0.28)"
      />
      <text
        x="208"
        y="100"
        fill="#f5f5f7"
        fontSize="12"
        fontWeight="600"
      >
        State &amp; Sync Core
      </text>
      <text x="208" y="124" fill="#a1aab4" fontSize="10.5">
        • Offline Queue
      </text>
      <text x="208" y="146" fill="#a1aab4" fontSize="10.5">
        • Idempotency Keys
      </text>
      <text x="208" y="168" fill="#a1aab4" fontSize="10.5">
        • Role Isolation
      </text>
      <text x="208" y="190" fill="#a1aab4" fontSize="10.5">
        • Webhook Guards
      </text>
      <text x="208" y="212" fill="#a1aab4" fontSize="10.5">
        • Retry Boundaries
      </text>
      <text
        x="208"
        y="234"
        fill="#666b74"
        fontSize="9.5"
        fontFamily="monospace"
      >
        DETERMINISTIC FLOWS
      </text>

      {/* Arrow to Storage / Delivery */}
      <line
        x1="320"
        y1="162"
        x2="352"
        y2="162"
        stroke="rgba(255, 255, 255, 0.3)"
        strokeWidth="1.25"
        markerEnd="url(#hero-arrow)"
      />

      {/* Column 3: Verified Services */}
      <rect
        x="356"
        y="96"
        width="82"
        height="132"
        rx="6"
        fill="#15161a"
        stroke="rgba(255, 255, 255, 0.14)"
      />
      <text x="366" y="124" fill="#f5f5f7" fontSize="12" fontWeight="500">
        APIs &amp;
      </text>
      <text x="366" y="140" fill="#f5f5f7" fontSize="12" fontWeight="500">
        Ledgers
      </text>
      <text x="366" y="168" fill="#8a8f98" fontSize="10">
        Audit-ready
      </text>
      <text x="366" y="184" fill="#8a8f98" fontSize="10">
        Data &amp; Auth
      </text>
      <text x="366" y="210" fill="#a3c9b4" fontSize="9.5" fontFamily="monospace">
        VERIFIED
      </text>
    </svg>
  );
}
