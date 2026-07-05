import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

type Tab = 'login' | 'register'

const inputClass =
  'w-full rounded border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-gray-400'

// GİRİŞ YAP formu
function LoginForm() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    login(email) // demo: doğrulama yok
    navigate('/hesabim/adreslerim') // giriş sonrası hesabıma git
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm text-ink">*E-Posta</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label className="mb-2 block text-sm text-ink">*Şifre</label>
        <input type="password" required className={inputClass} />
      </div>

      <div className="text-right">
        <a href="#" className="text-sm text-gray-500 underline">
          Şifremi Unuttum?
        </a>
      </div>

      <button
        type="submit"
        className="w-full rounded bg-brand-dark py-4 font-bold text-white transition-opacity hover:opacity-90"
      >
        GİRİŞ YAP
      </button>
    </form>
  )
}

// ÜYE OL formu
function RegisterForm({ onSwitch }: { onSwitch: () => void }) {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    register(name, email) // demo
    navigate('/hesabim/adreslerim')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-ink">Ad</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm text-ink">Soyad</label>
          <input type="text" className={inputClass} />
        </div>
      </div>
      <div>
        <label className="mb-2 block text-sm text-ink">E-Posta</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label className="mb-2 block text-sm text-ink">Şifre</label>
        <input type="password" required className={inputClass} />
      </div>

      <button
        type="submit"
        className="w-full rounded bg-brand-dark py-4 font-bold text-white transition-opacity hover:opacity-90"
      >
        ÜYE OL
      </button>

      <p className="text-sm text-gray-600">
        Zaten hesabınız var mı?{' '}
        <button
          type="button"
          onClick={onSwitch}
          className="font-medium text-blue-600 hover:underline"
        >
          Giriş Yap
        </button>
      </p>
    </form>
  )
}

function Auth() {
  const [tab, setTab] = useState<Tab>('login')

  const tabClass = (active: boolean) =>
    'py-4 text-center font-semibold transition-colors ' +
    (active ? 'bg-white text-blue-600' : 'bg-gray-100 text-gray-500')

  return (
    <div className="mx-auto max-w-[500px] px-4 py-16">
      <div className="overflow-hidden rounded-lg border border-gray-200">
        <div className="grid grid-cols-2 border-b border-gray-200">
          <button onClick={() => setTab('login')} className={tabClass(tab === 'login')}>
            Giriş Yap
          </button>
          <button
            onClick={() => setTab('register')}
            className={tabClass(tab === 'register')}
          >
            Üye Ol
          </button>
        </div>

        <div className="p-8">
          {tab === 'login' ? (
            <LoginForm />
          ) : (
            <RegisterForm onSwitch={() => setTab('login')} />
          )}
        </div>
      </div>
    </div>
  )
}

export default Auth
