import { useState } from "react"
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogOut,
  Shield,
  User,
} from "lucide-react"
import { toast } from "sonner"

import bidvQr from "@/assets/bidv-qr.png"
import { ForgotPasswordDialog } from "@/components/ForgotPasswordDialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { loginStaff, logoutStaff, type LoginResponse } from "@/lib/api"

export function LoginCard() {
  const [staffId, setStaffId] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [recoveryOpen, setRecoveryOpen] = useState(false)
  const [session, setSession] = useState<LoginResponse | null>(null)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)

    if (!staffId.trim()) {
      const msg = "Vui lòng nhập Mã cán bộ của bạn."
      setErrorMsg(msg)
      toast.error("Thiếu thông tin đăng nhập", { description: msg })
      return
    }

    if (!password) {
      const msg = "Vui lòng nhập Mật khẩu của bạn."
      setErrorMsg(msg)
      toast.error("Thiếu thông tin đăng nhập", { description: msg })
      return
    }

    setIsLoading(true)
    try {
      const data = await loginStaff(staffId, password)
      setSession(data)
      toast.success("Xác thực thành công", {
        description: `Chào mừng ${data.user.full_name} (${data.user.staff_id}) đến với Hệ thống Vay Tiêu Dùng nội bộ BIDV.`,
      })
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Không thể kết nối tới máy chủ xác thực."
      setErrorMsg(msg)
      toast.error("Đăng nhập không thành công", { description: msg })
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = async () => {
    await logoutStaff().catch(() => {})
    setSession(null)
    setPassword("")
    setErrorMsg(null)
    toast.info("Đã đăng xuất khỏi hệ thống.")
  }

  if (session) {
    return (
      <Card className="w-full max-w-[420px] bg-white p-7 sm:p-9">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between gap-2">
            <Badge className="bg-[#006B68]/10 text-[#006B68] border-[#006B68]/20">
              <CheckCircle2 className="size-3.5" />
              Đã xác thực
            </Badge>
            <span className="text-xs text-slate-400">
              Mã CB: {session.user.staff_id}
            </span>
          </div>
          <CardTitle className="pt-2 text-[22px]">
            {session.user.full_name}
          </CardTitle>
          <CardDescription className="text-[13.5px] text-slate-500">
            {session.user.title} • {session.user.branch}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-center">
            <div>
              <div className="text-lg font-bold text-[#006B68]">
                {session.loans_summary.pending_count}
              </div>
              <div className="text-[11px] text-slate-500">Chờ thẩm định</div>
            </div>
            <div className="border-x border-slate-200/80">
              <div className="text-lg font-bold text-[#006B68]">
                {session.loans_summary.approved_today}
              </div>
              <div className="text-[11px] text-slate-500">Duyệt hôm nay</div>
            </div>
            <div>
              <div className="text-sm font-bold text-slate-800 leading-7">
                {session.loans_summary.disbursed_total}
              </div>
              <div className="text-[11px] text-slate-500">Giải ngân</div>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={handleLogout}
            className="w-full h-11 text-[14px] font-semibold"
          >
            <LogOut className="size-4" />
            Đăng xuất
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card className="w-full max-w-[420px] bg-white p-7 sm:p-9">
        <CardHeader className="pb-6">
          <CardTitle>Đăng nhập</CardTitle>
          <CardDescription className="text-[14px] text-slate-500">
            Chào mừng bạn đến với{" "}
            <span className="font-semibold text-[#006B68]">
              Hệ thống Vay Tiêu Dùng
            </span>
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700"
              >
                <AlertCircle className="size-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Mã cán bộ */}
            <div className="space-y-1.5">
              <Label htmlFor="staff-id">Mã cán bộ</Label>
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 left-3.5 size-[17px] -translate-y-1/2 text-slate-400" />
                <Input
                  id="staff-id"
                  type="text"
                  autoComplete="username"
                  placeholder="Nhập mã cán bộ"
                  value={staffId}
                  onChange={(e) => setStaffId(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Mật khẩu */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="password">Mật khẩu</Label>
                <button
                  type="button"
                  onClick={() => setRecoveryOpen(true)}
                  className="text-[12.5px] font-medium text-[#006B68] hover:text-[#004f4d] hover:underline transition-colors cursor-pointer"
                >
                  Quên mật khẩu / Mở khóa
                </button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-[17px] -translate-y-1/2 text-slate-400" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Nhập mật khẩu"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full h-11 text-[14.5px] font-semibold"
            >
              {isLoading && <Loader2 className="size-4 animate-spin" />}
              Đăng nhập
            </Button>
          </form>

          {/* QR Code Section */}
          <div className="mt-5 flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
            <div className="shrink-0 rounded-lg border border-slate-200 bg-white p-1.5 shadow-2xs">
              <img
                src={bidvQr}
                alt="Mã QR BIDV Vay Tiêu Dùng"
                className="size-[72px] object-contain"
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[13px] font-semibold text-slate-800">
                Quét mã QR để xác thực nhanh
              </span>
              <span className="mt-0.5 text-[11.5px] leading-snug text-slate-500">
                Mở ứng dụng nội bộ BIDV trên thiết bị di động và quét mã để truy
                cập.
              </span>
            </div>
          </div>

          {/* Security Notice */}
          <Separator className="my-4" />
          <div className="flex items-center gap-2 text-[12px] text-slate-500">
            <Shield className="size-4 shrink-0 text-slate-400" />
            <span>Không chia sẻ mật khẩu và mã OTP cho bất kỳ ai.</span>
          </div>
        </CardContent>
      </Card>

      <ForgotPasswordDialog
        open={recoveryOpen}
        onOpenChange={setRecoveryOpen}
        defaultStaffId={staffId}
      />
    </>
  )
}
