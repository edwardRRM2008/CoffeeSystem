import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"

export type SessionUser = {
  id: string
  name: string
  email: string
  role: string
  location: string
}

type StoredUser = SessionUser & { password: string }

type LoginInput = { email: string; password: string }
type RegisterInput = { name: string; email: string; password: string }
type ProfileInput = { name: string; location: string }

type AuthContextValue = {
  user: SessionUser | null
  isAuthenticated: boolean
  login: (input: LoginInput) => Promise<SessionUser>
  register: (input: RegisterInput) => Promise<SessionUser>
  updateProfile: (input: ProfileInput) => Promise<SessionUser>
  logout: () => void
}

const SESSION_KEY = "cafe-andino:session"
const USERS_KEY = "cafe-andino:users"

export const DEMO_CREDENTIALS = {
  email: "admin@cafeandino.co",
  password: "cafe1234",
}

const AuthContext = createContext<AuthContextValue | null>(null)

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

function toSession({ password: _password, ...session }: StoredUser): SessionUser {
  void _password
  return session
}

function readUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? (JSON.parse(raw) as StoredUser[]) : []
  } catch {
    return []
  }
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function ensureDemoUser(): StoredUser[] {
  const users = readUsers()
  if (!users.some((user) => user.email === DEMO_CREDENTIALS.email)) {
    users.push({
      id: "u-demo",
      name: "Edward Ramírez",
      email: DEMO_CREDENTIALS.email,
      password: DEMO_CREDENTIALS.password,
      role: "Administrador",
      location: "Cafe Andino · Sede Principal",
    })
    writeUsers(users)
  }
  return users
}

function readSession(): SessionUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as SessionUser) : null
  } catch {
    return null
  }
}

function persistSession(user: SessionUser | null) {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(SESSION_KEY)
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(readSession)

  const login = useCallback(async ({ email, password }: LoginInput) => {
    await wait(650)
    const users = ensureDemoUser()
    const match = users.find(
      (candidate) => candidate.email.toLowerCase() === email.trim().toLowerCase()
    )
    if (!match || match.password !== password) {
      throw new Error("Correo o contraseña incorrectos. Intenta de nuevo.")
    }
    const session = toSession(match)
    persistSession(session)
    setUser(session)
    return session
  }, [])

  const register = useCallback(async ({ name, email, password }: RegisterInput) => {
    await wait(750)
    const users = ensureDemoUser()
    const normalizedEmail = email.trim().toLowerCase()
    if (users.some((candidate) => candidate.email.toLowerCase() === normalizedEmail)) {
      throw new Error("Ya existe una cuenta registrada con este correo.")
    }
    const created: StoredUser = {
      id: `u-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: "Propietario",
      location: "Cafe Andino · Sede Principal",
    }
    writeUsers([...users, created])
    const session = toSession(created)
    persistSession(session)
    setUser(session)
    return session
  }, [])

  const updateProfile = useCallback(
    async ({ name, location }: ProfileInput) => {
      await wait(350)
      if (!user) {
        throw new Error("No hay una sesión activa.")
      }
      const next: SessionUser = {
        ...user,
        name: name.trim(),
        location: location.trim(),
      }
      const users = readUsers().map((candidate) =>
        candidate.id === next.id
          ? { ...candidate, name: next.name, location: next.location }
          : candidate
      )
      writeUsers(users)
      persistSession(next)
      setUser(next)
      return next
    },
    [user]
  )

  const logout = useCallback(() => {
    persistSession(null)
    setUser(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({ user, isAuthenticated: Boolean(user), login, register, updateProfile, logout }),
    [user, login, register, updateProfile, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
