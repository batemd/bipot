export interface StaffUser {
  staff_id: string
  full_name: string
  title: string
  branch: string
  email: string
  locked: boolean
}

export interface LoanSummary {
  pending_count: number
  approved_today: number
  disbursed_total: string
}

export interface LoginResponse {
  ok: boolean
  access_token: string
  user: StaffUser
  loans_summary: LoanSummary
}

export interface RecoveryResponse {
  ok: boolean
  message: string
  masked_email: string
}

async function parseJSON<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as T & { error?: string }
  if (!res.ok) {
    throw new Error(data.error || `Yêu cầu thất bại (${res.status})`)
  }
  return data
}

export async function loginStaff(
  staffId: string,
  password: string
): Promise<LoginResponse> {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({
      staff_id: staffId.trim(),
      password,
    }),
  })
  return parseJSON<LoginResponse>(res)
}

export async function requestRecovery(
  staffId: string,
  type: "reset" | "unlock"
): Promise<RecoveryResponse> {
  const res = await fetch("/api/auth/recovery", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({
      staff_id: staffId.trim(),
      type,
    }),
  })
  return parseJSON<RecoveryResponse>(res)
}

export async function logoutStaff(): Promise<void> {
  await fetch("/api/auth/logout", {
    method: "POST",
    credentials: "include",
  })
}
