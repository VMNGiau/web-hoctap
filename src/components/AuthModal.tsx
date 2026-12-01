import { useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { Cloud, CloudOff, LogOut, X, CheckCircle2 } from 'lucide-react'

interface AuthModalProps {
  open: boolean
  onClose: () => void
  userEmail: string | null
  onAuthChange: () => void
}

export function AuthModal({ open, onClose, userEmail, onAuthChange }: AuthModalProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  if (!open) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!supabase) return
    setLoading(true)
    setError(null)
    setMessage(null)

    try {
      if (mode === 'signin') {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password })
        if (err) throw err
        onAuthChange()
        onClose()
      } else {
        const { error: err } = await supabase.auth.signUp({ email, password })
        if (err) throw err
        setMessage('Đã tạo tài khoản! Kiểm tra email để xác nhận (nếu bật xác thực email).')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể xác thực.')
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    onAuthChange()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isSupabaseConfigured ? (
              <Cloud className="w-5 h-5 text-emerald-600" />
            ) : (
              <CloudOff className="w-5 h-5 text-amber-600" />
            )}
            <h3 className="text-base font-bold text-slate-900">Đồng bộ & Lưu trữ dữ liệu</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!isSupabaseConfigured ? (
          <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950">
              Hiện tại tiến độ bài học, điểm quiz và ghi chú cá nhân đang được lưu tự động trên{' '}
              <strong>trình duyệt này (LocalStorage)</strong>.
            </div>
            <p>
              Để đồng bộ đa thiết bị qua <strong>Supabase</strong>, bạn chỉ cần thêm{' '}
              <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">VITE_SUPABASE_URL</code> và{' '}
              <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">VITE_SUPABASE_ANON_KEY</code>{' '}
              vào biến môi trường (xem file <code className="font-mono">.env.example</code>) và chạy migration trong{' '}
              <code className="font-mono">supabase/migrations/</code>.
            </p>
          </div>
        ) : userEmail ? (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs sm:text-sm flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                Đang đồng bộ với tài khoản: <strong>{userEmail}</strong>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Đăng xuất
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className={`flex-1 py-1.5 rounded-lg cursor-pointer transition ${
                  mode === 'signin' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                }`}
              >
                Đăng nhập
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`flex-1 py-1.5 rounded-lg cursor-pointer transition ${
                  mode === 'signup' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                }`}
              >
                Đăng ký
              </button>
            </div>

            <input
              type="email"
              required
              placeholder="Email của bạn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
            <input
              type="password"
              required
              minLength={6}
              placeholder="Mật khẩu (tối thiểu 6 ký tự)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />

            {error && <div className="text-xs text-rose-600 font-medium">{error}</div>}
            {message && <div className="text-xs text-emerald-700 font-medium">{message}</div>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Đang xử lý...' : mode === 'signin' ? 'Đăng nhập & Đồng bộ' : 'Tạo tài khoản'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
