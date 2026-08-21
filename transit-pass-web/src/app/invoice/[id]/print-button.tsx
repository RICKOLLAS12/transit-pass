'use client';

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="print:hidden fixed top-4 right-4 flex items-center gap-2 bg-black text-white text-sm font-semibold px-4 py-2 rounded hover:bg-gray-800 transition-colors"
    >
      Imprimer
    </button>
  );
}
