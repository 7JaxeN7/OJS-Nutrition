import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

export type User = { name: string; email: string }

export type Address = {
  id: string
  title: string // "ev, iş vb..."
  firstName: string
  lastName: string
  address: string
  city: string
  district: string
  phone: string
}

type AuthContextType = {
  user: User | null
  isLoggedIn: boolean
  login: (email: string) => void
  register: (name: string, email: string) => void
  logout: () => void
  addresses: Address[]
  addAddress: (a: Omit<Address, 'id'>) => void
  updateAddress: (id: string, a: Omit<Address, 'id'>) => void
  removeAddress: (id: string) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [addresses, setAddresses] = useState<Address[]>([])

  // Demo: backend yok, o yüzden herhangi bir bilgi "giriş yapmış" sayılır.
  const login = (email: string) => {
    setUser({ name: email.split('@')[0] || 'Kullanıcı', email })
  }
  const register = (name: string, email: string) => {
    setUser({ name: name || 'Kullanıcı', email })
  }
  const logout = () => {
    setUser(null)
    setAddresses([])
  }

  const addAddress = (a: Omit<Address, 'id'>) => {
    setAddresses((prev) => [...prev, { ...a, id: crypto.randomUUID() }])
  }
  const updateAddress = (id: string, a: Omit<Address, 'id'>) => {
    setAddresses((prev) => prev.map((x) => (x.id === id ? { ...a, id } : x)))
  }
  const removeAddress = (id: string) => {
    setAddresses((prev) => prev.filter((x) => x.id !== id))
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: user !== null,
        login,
        register,
        logout,
        addresses,
        addAddress,
        updateAddress,
        removeAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth, AuthProvider içinde kullanılmalı')
  return ctx
}
