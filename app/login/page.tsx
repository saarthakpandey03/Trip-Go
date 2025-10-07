"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/hooks/use-auth"
import { motion } from "framer-motion"

function emailValid(email: string) {
  return /\S+@\S+\.\S+/.test(email)
}

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()

  // login state
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  // signup state
  const [sEmail, setSEmail] = useState("")
  const [sPass, setSPass] = useState("")
  const [sConf, setSConf] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  function doLogin(e: React.FormEvent) {
    e.preventDefault()
    const eMap: Record<string, string> = {}
    if (!emailValid(email)) eMap.email = "Enter a valid email."
    if (password.length < 6) eMap.password = "Password must be at least 6 characters."
    setErrors(eMap)
    if (Object.keys(eMap).length) return
    // simulate login
    login(email)
    setTimeout(() => router.push("/"), 300)
  }

  function doSignup(e: React.FormEvent) {
    e.preventDefault()
    const eMap: Record<string, string> = {}
    if (!emailValid(sEmail)) eMap.sEmail = "Enter a valid email."
    if (sPass.length < 6) eMap.sPass = "Password must be at least 6 characters."
    if (sPass !== sConf) eMap.sConf = "Passwords do not match."
    setErrors(eMap)
    if (Object.keys(eMap).length) return
    // simulate sign up -> logged in
    login(sEmail)
    setTimeout(() => router.push("/"), 300)
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      {/* background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0">
          <img
            src="/images/login-bg.jpg"
            alt="City skyline and travel collage background"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 to-background/70" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-md w-full px-4"
      >
        <Card className="bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/40 border-border/50 shadow-lg">
          <CardHeader>
            <CardTitle>Welcome to TripGo</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="mt-4">
                <form onSubmit={doLogin} className="space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor="lemail">Email</Label>
                    <Input
                      id="lemail"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={!!errors.email}
                      className="transition-[box-shadow,border-color] hover:border-ring focus-visible:border-ring focus-visible:ring-ring/40 focus-visible:ring-[3px]"
                    />
                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lpass">Password</Label>
                    <Input
                      id="lpass"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      aria-invalid={!!errors.password}
                      className="transition-[box-shadow,border-color] hover:border-ring focus-visible:border-ring focus-visible:ring-ring/40 focus-visible:ring-[3px]"
                    />
                    {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                  </div>
                  <Button
                    type="submit"
                    className="w-full shadow-[0_4px_0_theme(colors.border)] hover:translate-y-[1px] active:translate-y-[2px] transition-transform hover:scale-[1.01]"
                  >
                    Sign In
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup" className="mt-4">
                <form onSubmit={doSignup} className="space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor="semail">Email</Label>
                    <Input
                      id="semail"
                      value={sEmail}
                      onChange={(e) => setSEmail(e.target.value)}
                      aria-invalid={!!errors.sEmail}
                      className="transition-[box-shadow,border-color] hover:border-ring focus-visible:border-ring focus-visible:ring-ring/40 focus-visible:ring-[3px]"
                    />
                    {errors.sEmail && <p className="text-sm text-destructive">{errors.sEmail}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="spass">Password</Label>
                    <Input
                      id="spass"
                      type="password"
                      value={sPass}
                      onChange={(e) => setSPass(e.target.value)}
                      aria-invalid={!!errors.sPass}
                      className="transition-[box-shadow,border-color] hover:border-ring focus-visible:border-ring focus-visible:ring-ring/40 focus-visible:ring-[3px]"
                    />
                    {errors.sPass && <p className="text-sm text-destructive">{errors.sPass}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sconf">Confirm Password</Label>
                    <Input
                      id="sconf"
                      type="password"
                      value={sConf}
                      onChange={(e) => setSConf(e.target.value)}
                      aria-invalid={!!errors.sConf}
                      className="transition-[box-shadow,border-color] hover:border-ring focus-visible:border-ring focus-visible:ring-ring/40 focus-visible:ring-[3px]"
                    />
                    {errors.sConf && <p className="text-sm text-destructive">{errors.sConf}</p>}
                  </div>
                  <Button
                    type="submit"
                    className="w-full shadow-[0_4px_0_theme(colors.border)] hover:translate-y-[1px] active:translate-y-[2px] transition-transform hover:scale-[1.01]"
                  >
                    Create Account
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
