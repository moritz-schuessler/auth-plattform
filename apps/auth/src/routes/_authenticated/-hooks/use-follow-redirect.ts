import { useCallback } from "react"
import { isRedirect, useRouter } from "@tanstack/react-router"

const useFollowRedirect = () => {
  const router = useRouter()

  return useCallback(
    async (error: Error) => {
      if (!isRedirect(error)) {
        return
      }

      await router.navigate(router.resolveRedirect(error).options)
    },
    [router]
  )
}

export default useFollowRedirect
