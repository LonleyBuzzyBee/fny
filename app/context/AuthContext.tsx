import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import {
  createUserWithEmailAndPassword,
  getIdTokenResult,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth'
import { auth, firebaseEnabled } from '../lib/firebase'

type AuthValue = {
  user: User | null
  isAdmin: boolean
  loading: boolean
  enabled: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(firebaseEnabled)

  useEffect(() => {
    if (!auth) return
    return onAuthStateChanged(
      auth,
      async (nextUser) => {
        setUser(nextUser)
        if (nextUser) {
          try {
            const token = await getIdTokenResult(nextUser)
            setIsAdmin(token.claims.admin === true)
          } catch {
            setIsAdmin(false)
          }
        } else {
          setIsAdmin(false)
        }
        setLoading(false)
      },
      () => setLoading(false),
    )
  }, [])

  const value: AuthValue = {
    user,
    isAdmin,
    loading,
    enabled: firebaseEnabled,
    signIn: async (email, password) => {
      if (!auth)
        throw new Error('Sign-in is unavailable in the portfolio demo.')
      await signInWithEmailAndPassword(auth, email, password)
    },
    signUp: async (email, password) => {
      if (!auth)
        throw new Error('Sign-up is unavailable in the portfolio demo.')
      await createUserWithEmailAndPassword(auth, email, password)
    },
    signOut: async () => {
      if (auth) await firebaseSignOut(auth)
    },
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthValue {
  const context = useContext(AuthContext)
  if (!context) throw new Error('AuthProvider is missing.')
  return context
}
