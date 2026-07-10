import Sidebar from "@/components/general/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <header className="border-b bg-white px-6 py-4">
          <h1 className="text-lg font-semibold text-gray-900">
            Admin Dashboard
          </h1>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
