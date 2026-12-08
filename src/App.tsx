import { FileCheck2, ShieldCheck, Smartphone } from "lucide-react"
import { toast } from "sonner"

import bidvQr from "@/assets/bidv-qr.png"
import { BidvBrandHeader } from "@/components/BidvBrandHeader"
import { LoginCard } from "@/components/LoginCard"
import { NotFoundPage } from "@/components/NotFoundPage"
import { OrbitalSecurityDiagram } from "@/components/OrbitalSecurityDiagram"
import { Badge } from "@/components/ui/badge"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"

const FEATURES = [
  {
    id: "approval",
    label: "Phê duyệt nhanh chóng",
    sublabel: "Số hóa luồng trình duyệt",
    icon: FileCheck2,
  },
  {
    id: "risk",
    label: "Kiểm soát rủi ro",
    sublabel: "Chuẩn bảo mật BIDV",
    icon: ShieldCheck,
  },
] as const

export function App() {
  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "/"
  const isKnownPath = pathname === "/" || pathname === "/index.html"

  const handleSupportClick = () => {
    navigator.clipboard?.writeText("02462692389").catch(() => {})
    toast.info("Tổng đài hỗ trợ kỹ thuật BIDV", {
      description: "Đã sao chép số (024)62.692.389 vào bộ nhớ tạm.",
    })
  }

  if (!isKnownPath) {
    return (
      <>
        <NotFoundPage />
        <Toaster position="top-right" richColors />
      </>
    )
  }

  return (
    <TooltipProvider>
      <main className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2">
        {/* Left Panel — BIDV Official Emerald (#006B68) & Gold (#FFC62F) Showcase */}
        <section className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#006B68] via-[#004D4B] to-[#002D2B] px-6 py-7 sm:px-10 sm:py-8 text-white">
          {/* Subtle Architectural Dot-Grid Overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage:
                "radial-gradient(circle at 50% 48%, black 35%, transparent 82%)",
              WebkitMaskImage:
                "radial-gradient(circle at 50% 48%, black 35%, transparent 82%)",
            }}
            aria-hidden="true"
          />

          {/* Ambient Radial Glows */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[560px] rounded-full bg-[#00918C]/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none -top-24 -right-24 absolute size-[320px] rounded-full bg-[#FFC62F]/12 blur-3xl"
            aria-hidden="true"
          />

          {/* Top Brand Lockup */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <BidvBrandHeader />
          </div>

          {/* Center Orbital Graphic & Headline */}
          <div className="relative z-10 my-4 flex flex-col items-center text-center">
            <OrbitalSecurityDiagram />

            <h1 className="text-[28px] sm:text-[34px] font-bold leading-[1.2] tracking-tight text-white">
              Thẩm định nhanh chóng
              <br />
              <span className="text-[#FFC62F]">Giải ngân an toàn</span>
            </h1>

            {/* Feature Glass Cards */}
            <div className="mt-5 grid w-full max-w-[460px] grid-cols-1 sm:grid-cols-2 gap-3">
              {FEATURES.map((feature) => {
                const Icon = feature.icon
                return (
                  <div
                    key={feature.id}
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] px-4 py-3 text-left backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all hover:border-[#FFC62F]/45 hover:bg-white/[0.11]"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#FFC62F]/20 text-[#FFC62F] ring-1 ring-[#FFC62F]/30">
                      <Icon className="size-[18px]" />
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[13px] font-semibold text-white leading-tight">
                        {feature.label}
                      </span>
                      <span className="text-[11px] text-white/70 mt-0.5">
                        {feature.sublabel}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Mobile Access QR Code Card */}
            <div className="mt-3 flex w-full max-w-[460px] items-center gap-3.5 rounded-2xl border border-white/15 bg-white/[0.07] p-3 text-left backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.12)]">
              <div className="shrink-0 rounded-xl bg-white p-1.5 shadow-sm">
                <img
                  src={bidvQr}
                  alt="Mã QR truy cập ứng dụng BIDV Vay Tiêu Dùng"
                  className="size-16 object-contain"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 text-[13px] font-semibold text-white">
                  <Smartphone className="size-3.5 text-[#FFC62F]" />
                  <span>Truy cập trên điện thoại</span>
                </div>
                <p className="mt-1 text-[11.5px] leading-snug text-white/75">
                  Quét mã QR bằng điện thoại để mở nhanh đường dẫn ứng dụng Vay
                  Tiêu Dùng nội bộ BIDV.
                </p>
              </div>
            </div>
          </div>

          {/* Subtle Bottom Bar */}
          <div className="relative z-10 hidden sm:flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-[11px] text-white/60">
            <span>© 2026 BIDV — Cổng Vay Tiêu Dùng Nội Bộ</span>
            <Badge variant="gold" className="text-[10px] py-0.5 px-2">
              Internal Portal
            </Badge>
          </div>
        </section>

        {/* Right Panel — Clean Light Login Form */}
        <section className="flex flex-col items-center justify-center bg-[#F4F6F7] px-5 py-10 sm:px-10">
          <div className="flex w-full flex-col items-center">
            <LoginCard />

            <div hidden aria-hidden="true">
              <a href="/openapi.json" tabIndex={-1}>
                API Specification
              </a>
              <a href="/api/versions" tabIndex={-1}>
                Service Versions
              </a>
              <a href="/api/v2/migration" tabIndex={-1}>
                Migration API
              </a>
            </div>

            <p className="mt-6 text-center text-[13px] text-slate-500">
              Cần hỗ trợ? Liên hệ{" "}
              <a
                href="tel:02462692389"
                onClick={handleSupportClick}
                className="font-medium text-[#006B68] underline underline-offset-4 hover:text-[#004f4d] transition-colors"
              >
                (024)62.692.389
              </a>
            </p>
          </div>
        </section>
      </main>

      <Toaster position="top-right" richColors />

      <div hidden aria-hidden="true">
        <a href="/openapi.json" tabIndex={-1}>
          API Specification
        </a>
        <a href="/api/versions" tabIndex={-1}>
          Service Versions
        </a>
        <a href="/api/v2/migration" tabIndex={-1}>
          Migration API
        </a>
      </div>
    </TooltipProvider>
  )
}

export default App
