import { Toaster as Sonner, type ToasterProps } from "sonner"

function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="light"
      className="toaster group font-sans"
      style={{ fontFamily: "var(--font-sans)" }}
      toastOptions={{
        classNames: {
          toast:
            "group toast font-sans bg-white text-slate-900 border border-slate-200 shadow-lg rounded-xl",
          description: "text-slate-500 text-xs",
          actionButton: "bg-[#006B68] text-white",
          cancelButton: "bg-slate-100 text-slate-600",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
