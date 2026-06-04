import { useAuth } from "../context/AuthContext";

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-blue-500 shadow-sm">
        <div className="mx-auto flex flex-wrap max-w-xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-white">
            Secure Notes
          </h1>
          <div className="flex items-center gap-1">
            <button
              onClick={logout}
              className="rounded-lg border-none px-3 py-1.5 text-sm text-white text-center"
            >
              Logout
            </button>
            <div
              class="w-6 h-auto rounded-full bg-gray-300 flex items-center justify-center overflow-hidden"
              title={user?.name}
            >
              <svg viewBox="0 0 24 24" fill="gray" class="jad jar">
                <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-xl px-4 py-6">{children}</main>
    </div>
  );
}
