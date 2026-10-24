import { formatCurrency } from './utils/formatCurrency'

// A small test page to confirm Tailwind CSS is working.
function App() {
  return (
    <main className="min-h-screen bg-neutral-900 flex items-center justify-center p-6">
      <div className="max-w-md rounded-2xl border border-amber-400/40 bg-neutral-800 p-8 text-center shadow-xl">
        <h1 className="text-3xl font-bold text-amber-400">Doro Wat</h1>
        <p className="mt-3 text-neutral-300">
          Spicy chicken stew with boiled egg, served with enjera.
        </p>
        <p className="mt-4 text-2xl font-semibold text-white">{formatCurrency(450)}</p>
        <p className="text-sm text-neutral-500">(sample price, editable by owner)</p>
        <button className="mt-6 rounded-lg bg-amber-400 px-6 py-2 font-semibold text-neutral-900 transition hover:bg-amber-300">
          Reserve a Table
        </button>
      </div>
    </main>
  )
}

export default App