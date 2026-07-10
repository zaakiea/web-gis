export default function MapSkeleton() {
  return (
    <div className="h-[calc(100vh-4rem)] w-full animate-pulse bg-gray-100">
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-2 h-8 w-8 rounded-full bg-gray-300" />
          <p className="text-sm text-gray-400">Memuat peta...</p>
        </div>
      </div>
    </div>
  );
}
