export function validateUpiId(upi: string): boolean {
  // Basic UPI pattern: user@bank (loose validation)
  const re = /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/
  return re.test(upi.trim())
}

export function validateCardNumberLuhn(num: string): boolean {
  const digits = num.replace(/\D/g, "")
  if (digits.length < 12 || digits.length > 19) return false
  let sum = 0
  let alt = false
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = Number.parseInt(digits.charAt(i), 10)
    if (alt) {
      n *= 2
      if (n > 9) n -= 9
    }
    sum += n
    alt = !alt
  }
  return sum % 10 === 0
}

export function validateExpiry(exp: string): boolean {
  // MM/YY
  const m = /^(\d{2})\/(\d{2})$/.exec(exp.trim())
  if (!m) return false
  const mm = Number(m[1])
  const yy = Number(m[2]) // 00-99
  if (mm < 1 || mm > 12) return false

  // Interpret 20yy
  const now = new Date()
  const currentYY = now.getFullYear() % 100
  const fullYear = 2000 + yy
  // Expiry considered end of month
  const expDate = new Date(fullYear, mm, 0, 23, 59, 59)
  return expDate >= new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

export function validateCvv(cvv: string): boolean {
  return /^\d{3,4}$/.test(cvv.trim())
}
