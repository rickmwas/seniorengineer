type Props = {
  projectId: string;
  className?: string;
};

export function SystemDiagram({ projectId, className }: Props) {
  if (projectId === "kilimoiq") {
    return (
      <svg
        viewBox="0 0 420 190"
        role="img"
        aria-label="KilimoIQ workflow diagram connecting farmer harvest intake to grading and buyer matching"
        className={className}
      >
        <rect
          x="16"
          y="64"
          width="112"
          height="58"
          rx="6"
          fill="#15161a"
          stroke="rgba(255, 255, 255, 0.14)"
        />
        <text x="28" y="89" fill="#f5f5f7" fontSize="12.5" fontWeight="500">
          Farmer Intake
        </text>
        <text x="28" y="107" fill="#8a8f98" fontSize="10.5">
          Low-bandwidth entry
        </text>

        <line
          x1="128"
          y1="93"
          x2="156"
          y2="93"
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="1.5"
        />

        <rect
          x="156"
          y="64"
          width="110"
          height="58"
          rx="6"
          fill="#1c1e24"
          stroke="rgba(255, 255, 255, 0.42)"
        />
        <text x="168" y="89" fill="#ffffff" fontSize="12.5" fontWeight="500">
          Batch Grading
        </text>
        <text x="168" y="107" fill="#8a8f98" fontSize="10.5">
          Post-harvest lot
        </text>

        <line
          x1="266"
          y1="93"
          x2="294"
          y2="93"
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="1.5"
        />

        <rect
          x="294"
          y="64"
          width="110"
          height="58"
          rx="6"
          fill="#15161a"
          stroke="rgba(255, 255, 255, 0.14)"
        />
        <text x="306" y="89" fill="#f5f5f7" fontSize="12.5" fontWeight="500">
          Buyer Match
        </text>
        <text x="306" y="107" fill="#8a8f98" fontSize="10.5">
          Direct dispatch
        </text>
      </svg>
    );
  }

  if (projectId === "unpreset-pay") {
    return (
      <svg
        viewBox="0 0 420 200"
        role="img"
        aria-label="Unpreset Pay flow diagram showing tenant checkout, STK push request, idempotent webhook guard, and payment ledger"
        className={className}
      >
        <rect
          x="16"
          y="26"
          width="124"
          height="54"
          rx="6"
          fill="#15161a"
          stroke="rgba(255, 255, 255, 0.14)"
        />
        <text x="28" y="50" fill="#f5f5f7" fontSize="12" fontWeight="500">
          Tenant App
        </text>
        <text x="28" y="66" fill="#8a8f98" fontSize="10.5">
          Scoped API key
        </text>

        <line
          x1="140"
          y1="53"
          x2="168"
          y2="53"
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="1.5"
        />

        <rect
          x="168"
          y="26"
          width="112"
          height="54"
          rx="6"
          fill="#15161a"
          stroke="rgba(255, 255, 255, 0.14)"
        />
        <text x="180" y="50" fill="#f5f5f7" fontSize="12" fontWeight="500">
          STK Push
        </text>
        <text x="180" y="66" fill="#8a8f98" fontSize="10.5">
          Pending state
        </text>

        <line
          x1="224"
          y1="80"
          x2="224"
          y2="112"
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="1.5"
        />

        <rect
          x="148"
          y="112"
          width="152"
          height="58"
          rx="6"
          fill="#1c1e24"
          stroke="rgba(255, 255, 255, 0.45)"
        />
        <text x="160" y="137" fill="#ffffff" fontSize="12" fontWeight="500">
          Webhook Guard
        </text>
        <text x="160" y="155" fill="#8a8f98" fontSize="10.5">
          Signature + idempotency
        </text>

        <line
          x1="300"
          y1="141"
          x2="328"
          y2="141"
          stroke="rgba(255, 255, 255, 0.45)"
          strokeWidth="1.5"
        />

        <rect
          x="328"
          y="112"
          width="76"
          height="58"
          rx="6"
          fill="#15161a"
          stroke="rgba(255, 255, 255, 0.14)"
        />
        <text x="340" y="145" fill="#f5f5f7" fontSize="12" fontWeight="500">
          Ledger
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 210"
      role="img"
      aria-label="TotoAfya system boundary diagram showing Mother and Facility surfaces connected through an offline mutation queue to application services"
      className={className}
    >
      <rect
        x="16"
        y="24"
        width="136"
        height="56"
        rx="6"
        fill="#15161a"
        stroke="rgba(255, 255, 255, 0.14)"
      />
      <text x="30" y="49" fill="#f5f5f7" fontSize="13" fontWeight="500">
        Mother Surface
      </text>
      <text x="30" y="67" fill="#8a8f98" fontSize="11">
        Pregnancy &amp; tracking
      </text>

      <rect
        x="16"
        y="114"
        width="136"
        height="56"
        rx="6"
        fill="#15161a"
        stroke="rgba(255, 255, 255, 0.14)"
      />
      <text x="30" y="139" fill="#f5f5f7" fontSize="13" fontWeight="500">
        Facility Surface
      </text>
      <text x="30" y="157" fill="#8a8f98" fontSize="11">
        Nurse &amp; clinic workflows
      </text>

      <line
        x1="152"
        y1="52"
        x2="206"
        y2="96"
        stroke="rgba(255, 255, 255, 0.2)"
        strokeWidth="1.5"
      />
      <line
        x1="152"
        y1="142"
        x2="206"
        y2="96"
        stroke="rgba(255, 255, 255, 0.2)"
        strokeWidth="1.5"
      />

      <rect
        x="206"
        y="68"
        width="102"
        height="56"
        rx="6"
        fill="#1c1e24"
        stroke="rgba(255, 255, 255, 0.45)"
      />
      <text x="218" y="93" fill="#ffffff" fontSize="12" fontWeight="500">
        Sync Queue
      </text>
      <text x="218" y="110" fill="#8a8f98" fontSize="10.5">
        Offline mutations
      </text>

      <line
        x1="308"
        y1="96"
        x2="338"
        y2="96"
        stroke="rgba(255, 255, 255, 0.45)"
        strokeWidth="1.5"
      />

      <rect
        x="338"
        y="68"
        width="68"
        height="56"
        rx="6"
        fill="#15161a"
        stroke="rgba(255, 255, 255, 0.14)"
      />
      <text x="351" y="100" fill="#f5f5f7" fontSize="12" fontWeight="500">
        Services
      </text>
    </svg>
  );
}
