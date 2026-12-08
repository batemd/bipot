import bidvLogo from "@/assets/bidv-logo.png"

export function BidvBrandHeader() {
  return (
    <header className="flex flex-wrap items-center gap-4">
      {/* BIDV Official Logo Pill */}
      <div className="flex items-center justify-center rounded-lg bg-white px-3.5 py-2 shadow-sm">
        <img
          src={bidvLogo}
          alt="BIDV"
          className="h-6 w-auto object-contain select-none"
        />
      </div>

      {/* Vertical Divider */}
      <div className="h-9 w-px bg-white/25 hidden sm:block" />

      {/* Consumer Lending App Title & Subtitle */}
      <div className="flex flex-col">
        <div className="flex items-center gap-2 text-[21px] font-semibold tracking-tight text-white leading-tight">
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle
              cx="12"
              cy="12"
              r="8.5"
              stroke="#FFC62F"
              strokeWidth="2.4"
            />
            <circle cx="12" cy="12" r="3" fill="#FFC62F" />
          </svg>
          <span>Vay Tiêu Dùng</span>
        </div>
        <p className="text-[11px] font-normal text-white/80 tracking-wide">
          Hệ thống khởi tạo &amp; phê duyệt vay tiêu dùng nội bộ BIDV
        </p>
      </div>
    </header>
  )
}
