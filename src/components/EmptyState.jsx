function EmptyState({ onClear }) {
  return (
    <section
      className="rounded-xl border border-[#e2e8df] bg-white px-6 py-16 text-center"
      role="status"
      aria-live="polite"
    >
      <h2 className="text-xl font-bold text-[#183d2b]">
        No members found
      </h2>

      <p className="mt-2 text-slate-500">
        Try changing your search or filters.
      </p>

      <button
        type="button"
        onClick={onClear}
        className="mt-6 rounded-lg bg-[#254b33] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#183d2b] focus:outline-none focus:ring-2 focus:ring-[#52705b] focus:ring-offset-2"
      >
        Clear search and filters
      </button>
    </section>
  );
}

export default EmptyState;