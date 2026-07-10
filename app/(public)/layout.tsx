import Link from "next/link";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold text-gray-900">
            SIBATIK-GIS
          </Link>
          <nav className="flex gap-6">
            <Link
              href="/peta"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Peta
            </Link>
            <Link
              href="/katalog"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Katalog
            </Link>
            <Link
              href="/edukasi"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Edukasi
            </Link>
            <Link
              href="/tentang"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Tentang
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
    </div>
  );
}
