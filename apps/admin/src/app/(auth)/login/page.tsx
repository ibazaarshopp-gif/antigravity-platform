import LoginForm from './_components/LoginForm'

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-violet-600 mb-4">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Antigravity Admin</h1>
            <p className="text-gray-500 text-sm mt-1">Sign in to manage your spa</p>
          </div>
          <LoginForm />
        </div>
        <p className="text-center text-xs text-gray-400 mt-6">
          Antigravity Spa &copy; {new Date().getFullYear()}
        </p>
      </div>
    </main>
  )
}
