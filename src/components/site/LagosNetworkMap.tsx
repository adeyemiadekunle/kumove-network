"use client";

import { useState } from "react";
import { MapPin, Navigation, PackageCheck, Route as RouteIcon, Store } from "lucide-react";

type RouteNode = {
  id: string;
  role: string;
  zone: string;
  postcode: string;
  detail: string;
  eta: string;
  x: number;
  y: number;
  icon: "store" | "stop" | "driver" | "courier" | "customer";
};

const interactiveNodes: RouteNode[] = [
  {
    id: "business",
    role: "Merchant Dispatch",
    zone: "Ikeja GRA",
    postcode: "100271-IKJ",
    detail: "Parcel tagged with postcode & access note",
    eta: "09:15 WAT",
    x: 15,
    y: 34,
    icon: "store",
  },
  {
    id: "kustop",
    role: "KuStop Drop-off",
    zone: "Yaba / Herbert Macaulay",
    postcode: "101212-YAB",
    detail: "Consolidated with 6 nearby orders",
    eta: "09:32 WAT",
    x: 34,
    y: 58,
    icon: "stop",
  },
  {
    id: "kudriver",
    role: "KuDriver Linehaul",
    zone: "Third Mainland Corridor",
    postcode: "101233-TMB",
    detail: "Cross-lagoon van batch in transit",
    eta: "09:49 WAT",
    x: 54,
    y: 38,
    icon: "driver",
  },
  {
    id: "kucourier",
    role: "KuCourier Last Mile",
    zone: "Victoria Island",
    postcode: "106104-VI1",
    detail: "Final street leg assigned by proximity",
    eta: "10:04 WAT",
    x: 71,
    y: 66,
    icon: "courier",
  },
  {
    id: "customer",
    role: "Customer Arrival",
    zone: "Lekki Phase 1",
    postcode: "106104-LK1",
    detail: "Verified handoff via OTP & GPS stamp",
    eta: "10:12 WAT",
    x: 86,
    y: 44,
    icon: "customer",
  },
];

function NodeIcon({ kind }: { kind: RouteNode["icon"] }) {
  switch (kind) {
    case "store":
      return <Store className="h-3.5 w-3.5" />;
    case "stop":
      return <MapPin className="h-3.5 w-3.5" />;
    case "driver":
      return <RouteIcon className="h-3.5 w-3.5" />;
    case "courier":
      return <Navigation className="h-3.5 w-3.5" />;
    case "customer":
      return <PackageCheck className="h-3.5 w-3.5" />;
  }
}

export function LagosNetworkMap({ className = "" }: { className?: string }) {
  const [activeId, setActiveId] = useState<string>("kudriver");

  const activeNode =
    interactiveNodes.find((node) => node.id === activeId) ?? interactiveNodes[2];

  return (
    <div
      className={`lagos-map flex flex-col justify-between ${className}`}
      role="region"
      aria-label="Interactive Kumove delivery route across Lagos"
    >
      <div className="network-aurora" />

      {/* Top Interactive Map Canvas */}
      <div className="relative min-h-[270px] sm:min-h-[320px] flex-1 overflow-hidden">
        {/* Subtle grid backdrop */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(hsl(44 43% 94% / 0.16) 1px, transparent 1px), linear-gradient(90deg, hsl(44 43% 94% / 0.16) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            transform: "skewY(-6deg) scale(1.2)",
          }}
          aria-hidden="true"
        />

        <div className="lagos-map-label">Lagos network · Ikeja to Lekki</div>

        {/* Stylized Lagos Lagoon & Route Path SVG */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="kumove-route-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(187 72% 50%)" />
              <stop offset="55%" stopColor="hsl(73 80% 62%)" />
              <stop offset="100%" stopColor="hsl(187 72% 62%)" />
            </linearGradient>
            <filter id="kumove-glow">
              <feGaussianBlur stdDeviation="1.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Lagos Lagoon subtle contour */}
          <path
            d="M 46 0 C 50 22, 56 38, 52 56 C 48 74, 60 88, 70 100 L 100 100 L 100 0 Z"
            fill="hsl(187 72% 39% / 0.1)"
          />
          <path
            d="M 46 0 C 50 22, 56 38, 52 56 C 48 74, 60 88, 70 100"
            fill="none"
            stroke="hsl(187 72% 50% / 0.25)"
            strokeWidth="0.45"
            strokeDasharray="1.5 1.5"
          />

          {/* Secondary feeder corridors */}
          <path
            d="M 6 22 L 15 34 L 30 24 L 54 38 M 22 76 L 34 58 L 54 80 L 71 66"
            fill="none"
            stroke="hsl(44 43% 94% / 0.14)"
            strokeWidth="0.35"
          />

          {/* Primary active Kumove corridor */}
          <path
            d="M 15 34 Q 24 50 34 58 T 54 38 T 71 66 T 86 44"
            fill="none"
            stroke="url(#kumove-route-grad)"
            strokeWidth="0.9"
            strokeLinecap="round"
            filter="url(#kumove-glow)"
          />
          <path
            d="M 15 34 Q 24 50 34 58 T 54 38 T 71 66 T 86 44"
            fill="none"
            stroke="hsl(73 80% 62%)"
            strokeWidth="0.45"
            strokeDasharray="1.8 2.2"
            strokeLinecap="round"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="16"
              to="0"
              dur="2.4s"
              repeatCount="indefinite"
            />
          </path>

          {/* Animated parcel pulse along path */}
          <circle r="1.5" fill="hsl(73 80% 62%)">
            <animateMotion
              dur="6s"
              repeatCount="indefinite"
              path="M 15 34 Q 24 50 34 58 T 54 38 T 71 66 T 86 44"
            />
          </circle>
        </svg>

        {/* Interactive corridor nodes */}
        {interactiveNodes.map((node, index) => {
          const isActive = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              onMouseEnter={() => setActiveId(node.id)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 focus:outline-none"
              aria-label={`${node.role} in ${node.zone}`}
              aria-pressed={isActive}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all sm:h-8 sm:w-8 ${
                  isActive
                    ? "scale-110 border-[hsl(var(--primary))] bg-[hsl(var(--accent))] text-[hsl(var(--accent-foreground))] shadow-[0_0_0_6px_hsl(73_80%_62%/0.28)]"
                    : "border-[hsl(var(--primary))] bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))] opacity-90 hover:scale-105"
                }`}
              >
                <NodeIcon kind={node.icon} />
              </span>
              <span
                className={`pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 font-mono-brand text-[9px] uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-[hsl(var(--accent))] font-semibold text-[hsl(var(--accent-foreground))] shadow-sm"
                    : "bg-[hsl(var(--primary)/0.85)] text-[hsl(var(--primary-foreground)/0.85)]"
                }`}
              >
                {String(index + 1).padStart(2, "0")} {node.zone.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Docked Bottom Route Inspection Panel (never covers map nodes) */}
      <div className="relative z-10 border-t border-[hsl(var(--primary-foreground)/0.14)] bg-[hsl(var(--primary)/0.92)] p-4 sm:p-5 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono-brand text-[10px] uppercase tracking-wider text-[hsl(var(--primary-foreground)/0.65)]">
              {activeNode.postcode}
            </span>
            <span className="rounded-full bg-[hsl(var(--accent)/0.18)] px-2.5 py-0.5 font-mono-brand text-[10px] font-medium text-[hsl(var(--accent))]">
              {activeNode.eta}
            </span>
          </div>
          <span className="font-mono-brand text-[9px] uppercase tracking-wider text-[hsl(var(--primary-foreground)/0.55)]">
            Select node 01–05
          </span>
        </div>

        <div className="mt-2 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <strong className="font-display text-lg sm:text-xl font-bold tracking-tight text-[hsl(var(--primary-foreground))]">
            {activeNode.role}
          </strong>
          <span className="text-xs font-medium text-[hsl(var(--accent))]">
            {activeNode.zone}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-[hsl(var(--primary-foreground)/0.78)]">
          {activeNode.detail}
        </p>
      </div>
    </div>
  );
}
