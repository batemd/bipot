import type { IncomingMessage, ServerResponse } from "node:http"

const BACKEND_ORIGIN = "http://gw-8f3c9a2e-vtd.vaytieudungbidv.com"

const FALLBACK_HTML = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>404 — Không tìm thấy trang | BIDV Vay Tiêu Dùng</title>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        min-height: 100vh; display: flex; align-items: center; justify-content: center;
        padding: 24px; font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
        background: linear-gradient(135deg, #006b68 0%, #004d4b 50%, #002d2b 100%);
      }
      .card {
        width: 100%; max-width: 460px; background: #fff; color: #0f172a;
        border-radius: 20px; padding: 40px 32px; text-align: center;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
      }
      .code { font-size: 64px; font-weight: 800; color: #006b68; margin-bottom: 12px; }
      h1 { font-size: 22px; font-weight: 700; margin-bottom: 10px; }
      p { font-size: 14px; line-height: 1.6; color: #64748b; margin-bottom: 24px; }
      .btn {
        display: inline-flex; align-items: center; justify-content: center;
        height: 44px; padding: 0 24px; border-radius: 10px;
        background: #006b68; color: #fff; font-size: 14px; font-weight: 600;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <div class="code">404</div>
      <h1>Không tìm thấy đường dẫn</h1>
      <p>Trang hoặc dịch vụ bạn yêu cầu hiện không khả dụng trong Hệ thống Vay Tiêu Dùng nội bộ BIDV.</p>
      <a class="btn" href="/">Quay về trang đăng nhập</a>
    </main>
  </body>
</html>`

async function readBody(req: IncomingMessage): Promise<Buffer | undefined> {
  if (req.method === "GET" || req.method === "HEAD") {
    return undefined
  }
  const chunks: Buffer[] = []
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
  }
  return chunks.length > 0 ? Buffer.concat(chunks) : undefined
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
) {
  try {
    const reqUrl = new URL(req.url || "/", "http://localhost")
    const targetPath = reqUrl.searchParams.get("__path") || reqUrl.pathname
    reqUrl.searchParams.delete("__path")

    const query = reqUrl.searchParams.toString()
    const targetUrl = `${BACKEND_ORIGIN}${targetPath}${query ? `?${query}` : ""}`

    const headers = new Headers()
    for (const [key, value] of Object.entries(req.headers)) {
      if (!value) continue
      const lower = key.toLowerCase()
      if (
        lower === "host" ||
        lower === "connection" ||
        lower === "content-length"
      ) {
        continue
      }
      headers.set(key, Array.isArray(value) ? value.join(", ") : value)
    }

    const body = await readBody(req)
    const upstream = await fetch(targetUrl, {
      method: req.method || "GET",
      headers,
      body: body ? new Uint8Array(body) : undefined,
      signal: AbortSignal.timeout(10000),
    })

    res.statusCode = upstream.status

    upstream.headers.forEach((value, key) => {
      const lower = key.toLowerCase()
      if (lower === "set-cookie" || lower === "transfer-encoding") {
        return
      }
      res.setHeader(key, value)
    })

    const getSetCookie = (
      upstream.headers as Headers & { getSetCookie?: () => string[] }
    ).getSetCookie
    if (typeof getSetCookie === "function") {
      const cookies = getSetCookie.call(upstream.headers)
      if (cookies.length > 0) {
        res.setHeader("Set-Cookie", cookies)
      }
    } else {
      const cookie = upstream.headers.get("set-cookie")
      if (cookie) {
        res.setHeader("Set-Cookie", cookie)
      }
    }

    const buf = Buffer.from(await upstream.arrayBuffer())
    res.end(buf)
  } catch {
    const accept = String(req.headers.accept || "")
    if (accept.includes("text/html")) {
      res.statusCode = 404
      res.setHeader("Content-Type", "text/html; charset=utf-8")
      res.setHeader("Cache-Control", "no-store")
      res.end(FALLBACK_HTML)
      return
    }

    res.statusCode = 503
    res.setHeader("Content-Type", "application/json; charset=utf-8")
    res.setHeader("Cache-Control", "no-store")
    res.end(
      JSON.stringify({
        error: "Không thể kết nối tới máy chủ xử lý. Vui lòng thử lại sau.",
      })
    )
  }
}
