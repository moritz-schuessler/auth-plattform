import { useEffect } from "react"
import { useRouter } from "@tanstack/react-router"
import { authClient } from "@/lib/auth/client/auth-client"

const useWatchSession = () => {
  const router = useRouter()
  const { data, isPending, error } = authClient.useSession()
  const isSignedOut = !isPending && !error && !data

  useEffect(() => {
    if (isSignedOut) {
      void router.invalidate()
    }
  }, [isSignedOut, router])
}

export default useWatchSession
