import { useMutation } from "@tanstack/react-query"
import useEnsureSession from "../../-hooks/use-ensure-session"
import { authClient } from "@/lib/auth/client/auth-client"

const useChangePassword = () => {
  const ensureSession = useEnsureSession()
  return useMutation({
    mutationFn: async (data: {
      currentPassword: string
      newPassword: string
    }) => {
      const response = await authClient.changePassword({
        ...data,
        revokeOtherSessions: true,
      })

      if (response.error) {
        await ensureSession(response.error.status)
        throw new Error(response.error.message || "Change password failed")
      }

      return response.data
    },
  })
}

export default useChangePassword
