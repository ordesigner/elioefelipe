import Link from "next/link";
export default function Home() {
  return (
    <div className="min-h-screen p-8 sm:p-20">
      <main className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold">Psych SaaS</h1>
        <p className="text-gray-600">MVP: Booking and Dashboard</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link className="rounded-lg border p-4 hover:bg-gray-50" href="/book/demo-professional">
            <h2 className="font-medium">Public Booking</h2>
            <p className="text-sm text-gray-600">Select a service and time</p>
          </Link>
          <Link className="rounded-lg border p-4 hover:bg-gray-50" href="/dashboard">
            <h2 className="font-medium">Professional Dashboard</h2>
            <p className="text-sm text-gray-600">View calendar and export CSV</p>
          </Link>
        </div>
      </main>
    </div>
  );
}
