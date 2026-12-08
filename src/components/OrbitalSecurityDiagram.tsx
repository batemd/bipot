import { useState } from "react"
import {
  BadgeCheck,
  BarChart2,
  Calendar,
  FileText,
  Landmark,
  Users,
  Wallet,
} from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface OrbitNode {
  id: string
  label: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  /** Angle in degrees where 0 is top (12 o'clock), clockwise */
  angle: number
}

const ORBIT_NODES: OrbitNode[] = [
  {
    id: "badge",
    label: "Phê duyệt hạn mức",
    description: "Trình duyệt & kiểm soát điều kiện vay",
    icon: BadgeCheck,
    angle: 0,
  },
  {
    id: "scoring",
    label: "Thẩm định tín dụng",
    description: "Chấm điểm tín dụng & đánh giá thu nhập",
    icon: BarChart2,
    angle: 60,
  },
  {
    id: "customers",
    label: "Khách hàng cá nhân",
    description: "Tra cứu hồ sơ & lịch sử quan hệ tín dụng",
    icon: Users,
    angle: 120,
  },
  {
    id: "docs",
    label: "Hồ sơ vay tiêu dùng",
    description: "Số hóa chứng từ & hợp đồng tín dụng",
    icon: FileText,
    angle: 180,
  },
  {
    id: "branch",
    label: "Mạng lưới Chi nhánh",
    description: "Phân luồng xử lý theo đơn vị kinh doanh",
    icon: Landmark,
    angle: 240,
  },
  {
    id: "schedule",
    label: "Giải ngân & Thu nợ",
    description: "Theo dõi tiến độ giải ngân & kỳ hạn trả nợ",
    icon: Calendar,
    angle: 300,
  },
]

export function OrbitalSecurityDiagram() {
  const [activeId, setActiveId] = useState<string>("scoring")
  const activeNode =
    ORBIT_NODES.find((node) => node.id === activeId) ?? ORBIT_NODES[1]

  // Orbit radius in px (container is 360x360, center is 180,180)
  const radius = 114

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      <div className="relative size-[320px] sm:size-[360px]">
        {/* Slow-Rotating Outer Telemetry Ring */}
        <svg
          viewBox="0 0 360 360"
          className="absolute inset-0 size-full pointer-events-none animate-orbit-spin-slow"
          aria-hidden="true"
        >
          <circle
            cx="180"
            cy="180"
            r="168"
            fill="none"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle cx="180" cy="12" r="2.8" fill="#FFC62F" />
          <circle cx="180" cy="12" r="7" fill="#FFC62F" fillOpacity="0.22" />
          <circle cx="180" cy="348" r="2" fill="rgba(255,255,255,0.45)" />
        </svg>

        {/* Static Concentric Rings, Golden Arc & Spokes SVG */}
        <svg
          viewBox="0 0 360 360"
          className="absolute inset-0 size-full pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="goldArc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFC62F" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FFC62F" stopOpacity="0.05" />
            </linearGradient>
            <radialGradient id="centerHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFC62F" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#006B68" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft Center Halo */}
          <circle cx="180" cy="180" r="95" fill="url(#centerHalo)" />

          {/* Golden Highlight Arc */}
          <path
            d="M 55 288 A 165 165 0 0 1 225 21"
            fill="none"
            stroke="url(#goldArc)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Middle orbit ring */}
          <circle
            cx="180"
            cy="180"
            r="114"
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />

          {/* Inner accent ring */}
          <circle
            cx="180"
            cy="180"
            r="72"
            fill="none"
            stroke="rgba(255,198,47,0.28)"
            strokeWidth="1"
          />

          {/* Dashed Spokes from center to each of the 6 nodes */}
          {ORBIT_NODES.map((node) => {
            const rad = ((node.angle - 90) * Math.PI) / 180
            const x2 = 180 + Math.cos(rad) * radius
            const y2 = 180 + Math.sin(rad) * radius
            const isActive = node.id === activeId
            return (
              <line
                key={node.id}
                x1="180"
                y1="180"
                x2={x2}
                y2={y2}
                stroke={
                  isActive
                    ? "rgba(255, 198, 47, 0.75)"
                    : "rgba(255, 255, 255, 0.16)"
                }
                strokeWidth={isActive ? "1.75" : "1"}
                strokeDasharray="3.5 3.5"
              />
            )
          })}
        </svg>

        {/* Center White Consumer Loan Hub */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="rounded-[24px] border border-white/25 bg-white/12 p-2.5 backdrop-blur-md shadow-[0_0_40px_rgba(0,0,0,0.18)] animate-orbit-pulse">
            <div className="relative flex size-[66px] sm:size-[74px] items-center justify-center rounded-2xl bg-white shadow-[0_12px_36px_rgba(0,0,0,0.28)]">
              <Wallet className="size-8 text-[#006B68]" strokeWidth={2.1} />
              <span
                className="absolute -top-1 -right-1 size-3 rounded-full border-2 border-[#00504E] bg-[#FFC62F] shadow-sm"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* 6 Surrounding Interactive Consumer Lending Nodes */}
        {ORBIT_NODES.map((node) => {
          const Icon = node.icon
          const isActive = node.id === activeId
          const rad = ((node.angle - 90) * Math.PI) / 180
          const xPercent = 50 + ((Math.cos(rad) * radius) / 360) * 100
          const yPercent = 50 + ((Math.sin(rad) * radius) / 360) * 100

          return (
            <Tooltip key={node.id}>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => setActiveId(node.id)}
                  onMouseEnter={() => setActiveId(node.id)}
                  style={{
                    left: `${xPercent}%`,
                    top: `${yPercent}%`,
                  }}
                  aria-label={node.label}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 z-20 flex size-11 sm:size-12 items-center justify-center rounded-xl border backdrop-blur-md transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#FFC62F]",
                    isActive
                      ? "border-[#FFC62F] bg-[#FFC62F]/20 text-[#FFC62F] shadow-[0_0_26px_rgba(255,198,47,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] scale-110"
                      : "border-white/18 bg-white/10 text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] hover:border-white/40 hover:bg-white/18 hover:text-white"
                  )}
                >
                  <Icon className="size-[19px]" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top">
                <div className="flex flex-col gap-0.5">
                  <span className="font-semibold text-[#FFC62F]">
                    {node.label}
                  </span>
                  <span className="text-[11px] text-white/80">
                    {node.description}
                  </span>
                </div>
              </TooltipContent>
            </Tooltip>
          )
        })}
      </div>

      {/* Live Active Module Readout Pill */}
      <div className="-mt-2 mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-xs backdrop-blur-md shadow-sm">
        <span className="size-2 shrink-0 rounded-full bg-[#FFC62F] shadow-[0_0_8px_#FFC62F]" />
        <span className="font-semibold text-[#FFC62F]">{activeNode.label}</span>
        <span className="hidden sm:inline text-white/40">•</span>
        <span className="hidden sm:inline text-white/80">
          {activeNode.description}
        </span>
      </div>
    </div>
  )
}
