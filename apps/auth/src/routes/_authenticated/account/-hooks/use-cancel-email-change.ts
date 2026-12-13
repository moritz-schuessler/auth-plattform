import { useMutation } from "@tanstack/react-query"
import { useRouter } from "@tanstack/react-router"
import { createServerFn } from "@tanstack/react-start"
import { eq } from "drizzle-orm"
import useFollowRedirect from "../../-hooks/use-follow-redirect"
import { requireSession } from "@/lib/auth/server/guards"
import db from "@/data/db"
import { user } from "@/data/schema"

const cancelEmailChange = createServerFn({ method: "POST" }).handler(
  async () => {
    const session = await requireSession()

    await db
      .update(user)
      .set({ pendingEmail: null })
      .where(eq(user.id, session.user.id))
  }
)

const useCancelEmailChange = () => {
  const router = useRouter()
  const followRedirect = useFollowRedirect()

  return useMutation({
    mutationFn: async () => {
      await cancelEmailChange()
    },
    onSuccess: async () => {
      await router.invalidate()
    },
    onError: followRedirect,
  })
}

export default useCancelEmailChange
