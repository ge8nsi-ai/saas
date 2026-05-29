import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800">Lumière CRM</h2>
        </div>
        <nav className="mt-6">
          <Link href="/dashboard" className="block px-6 py-3 text-gray-600 hover:bg-gray-50 hover:text-indigo-600 transition-colors">
            Dashboard
          </Link>
          <Link href="/dashboard/clients" className="block px-6 py-3 text-gray-600 hover:bg-gray-50 hover:text-indigo-600 transition-colors">
            Clients
          </Link>
          <Link href="/dashboard/appointments" className="block px-6 py-3 text-gray-600 hover:bg-gray-50 hover:text-indigo-600 transition-colors">
            Appointments
          </Link>
          <Link href="/dashboard/settings" className="block px-6 py-3 text-gray-600 hover:bg-gray-50 hover:text-indigo-600 transition-colors">
            Settings
          </Link>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-xl font-semibold text-gray-800">Overview</h1>
            <div className="flex items-center space-x-4">
               <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                 AD
               </div>
            </div>
          </div>
        </header>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}
