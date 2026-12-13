import { useMutation } from "@tanstack/react-query"
import useEnsureSession from "../../-hooks/use-ensure-session"
import { authClient } from "@/lib/auth/client/auth-client"

const useDeleteAccount = () => {
  const ensureSession = useEnsureSession()
  return useMutation({
    mutationFn: async (data: { password: string }) => {
      const response = await authClient.deleteUser(data)

      if (response.error) {
        await ensureSession(response.error.status)
        throw new Error(response.error.message || "Delete account failed")
      }

      return response.data
    },
  })
}

export default useDeleteAccount
