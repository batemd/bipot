import { ArrowLeft, FileQuestion } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export function NotFoundPage() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#006B68] via-[#004D4B] to-[#002D2B] px-5 py-10">
      <Card className="w-full max-w-[460px] bg-white p-8 sm:p-10 text-center shadow-2xl">
        <CardHeader className="items-center pb-4">
          <Badge className="mb-3 bg-[#FFC62F]/20 text-[#9A6B00] border-[#FFC62F]/40">
            <FileQuestion className="size-3.5" />
            HTTP 404 • NOT FOUND
          </Badge>
          <div className="text-[64px] font-extrabold leading-none tracking-tight text-[#006B68]">
            404
          </div>
          <CardTitle className="pt-2 text-[22px]">
            Không tìm thấy đường dẫn
          </CardTitle>
          <CardDescription className="text-[14px] text-slate-500 leading-relaxed pt-1">
            Trang bạn đang truy cập không tồn tại hoặc đã được chuyển sang địa
            chỉ khác trong Hệ thống Vay Tiêu Dùng nội bộ BIDV.
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-2">
          <Button asChild className="w-full h-11 text-[14.5px] font-semibold">
            <a href="/">
              <ArrowLeft className="size-4" />
              Quay về trang đăng nhập
            </a>
          </Button>

          <Separator className="my-5" />
          <p className="text-[12px] text-slate-500">
            Cần hỗ trợ? Liên hệ{" "}
            <a
              href="tel:02462692389"
              className="font-semibold text-[#006B68] underline underline-offset-4 hover:text-[#004f4d]"
            >
              (024)62.692.389
            </a>
          </p>
        </CardContent>
      </Card>
    </main>
  )
}
