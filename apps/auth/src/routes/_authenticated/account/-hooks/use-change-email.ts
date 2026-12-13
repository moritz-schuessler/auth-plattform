import { useMutation } from "@tanstack/react-query"
import { useRouter } from "@tanstack/react-router"
import useEnsureSession from "../../-hooks/use-ensure-session"
import { authClient } from "@/lib/auth/client/auth-client"

const useChangeEmail = () => {
  const ensureSession = useEnsureSession()
  const router = useRouter()

  return useMutation({
    mutationFn: async (data: { newEmail: string }) => {
      const response = await authClient.changeEmail({
        ...data,
        callbackURL: "/account",
      })

      if (response.error) {
        await ensureSession(response.error.status)
        throw new Error(response.error.message || "Change email failed")
      }

      return response.data
    },
    onSuccess: async () => {
      await router.invalidate()
    },
  })
}

export default useChangeEmail
