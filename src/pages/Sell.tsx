import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUserProfile, isProfileComplete } from '../api/auth'
import SellItemForm from '../components/SellItemForm'
import { supabase } from '../utils/supabase'

function Sell() {
  const navigate = useNavigate()

  useEffect(() => {
    async function ensureProfileComplete() {
      if (!supabase) return

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        return
      }

      try {
        const profile = await getUserProfile(user.id)
        if (!isProfileComplete(profile)) {
          navigate('/profile', { replace: true })
        }
      } catch (error) {
        console.error('[Sell] Failed to verify profile completeness:', error)
      }
    }

    void ensureProfileComplete()
  }, [navigate])

  return (
    <section>
      <SellItemForm />
    </section>
  )
}

export default Sell
