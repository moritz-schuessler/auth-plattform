import { useCallback } from "react"
import { isRedirect, useRouter } from "@tanstack/react-router"
import { requireSession } from "@/lib/auth/server/guards"

const UNAUTHORIZED = 401

const useEnsureSession = () => {
  const router = useRouter()

  return useCallback(
    async (status: number) => {
      if (status !== UNAUTHORIZED) {
        return
      }

      try {
        await requireSession()
      } catch (error) {
        if (!isRedirect(error)) {
          throw error
        }

        await router.navigate(router.resolveRedirect(error).options)
      }
    },
    [router]
  )
}

export default useEnsureSession
