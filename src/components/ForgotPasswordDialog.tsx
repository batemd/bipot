import { useEffect, useState } from "react"
import { KeyRound, Loader2, LockOpen, User } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { requestRecovery } from "@/lib/api"
import { cn } from "@/lib/utils"

interface ForgotPasswordDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultStaffId?: string
}

type RequestType = "reset" | "unlock"

export function ForgotPasswordDialog({
  open,
  onOpenChange,
  defaultStaffId = "",
}: ForgotPasswordDialogProps) {
  const [requestType, setRequestType] = useState<RequestType>("reset")
  const [staffId, setStaffId] = useState(defaultStaffId)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (open && defaultStaffId) {
      setStaffId(defaultStaffId)
    }
  }, [open, defaultStaffId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!staffId.trim()) {
      toast.error("Vui lòng nhập mã cán bộ", {
        description: "Mã cán bộ là thông tin bắt buộc để xử lý yêu cầu.",
      })
      return
    }

    setIsSubmitting(true)
    try {
      const res = await requestRecovery(staffId, requestType)
      onOpenChange(false)
      toast.success(
        requestType === "reset"
          ? "Đã gửi yêu cầu cấp lại mật khẩu"
          : "Đã mở khóa tài khoản",
        {
          description: res.message,
        }
      )
    } catch (err) {
      toast.error("Không thể xử lý yêu cầu", {
        description:
          err instanceof Error
            ? err.message
            : "Không thể kết nối tới máy chủ BIDV.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Quên mật khẩu / Mở khóa tài khoản</DialogTitle>
          <DialogDescription>
            Chọn loại hỗ trợ và nhập mã cán bộ BIDV để nhận mã xác thực OTP.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setRequestType("reset")}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer",
                requestType === "reset"
                  ? "bg-white text-[#006B68] shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              <KeyRound className="size-3.5" />
              Cấp lại mật khẩu
            </button>
            <button
              type="button"
              onClick={() => setRequestType("unlock")}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer",
                requestType === "unlock"
                  ? "bg-white text-[#006B68] shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              <LockOpen className="size-3.5" />
              Mở khóa tài khoản
            </button>
          </div>

          <div className="space-y-2">
            <Label htmlFor="recovery-staff-id">Mã cán bộ</Label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                id="recovery-staff-id"
                placeholder="Nhập mã cán bộ"
                value={staffId}
                onChange={(e) => setStaffId(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="h-10"
            >
              Hủy
            </Button>
            <Button type="submit" disabled={isSubmitting} className="h-10">
              {isSubmitting && <Loader2 className="size-4 animate-spin" />}
              {requestType === "reset" ? "Gửi mã OTP" : "Yêu cầu mở khóa"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
