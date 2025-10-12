import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8">AI Report App</h1>
        <p className="text-xl mb-8">AI-powered sales prediction and reporting</p>
        <Link 
          href="/reports" 
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors"
        >
          Go to Reports
        </Link>
      </div>
    </main>
  )
}

