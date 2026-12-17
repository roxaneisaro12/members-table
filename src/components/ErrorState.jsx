function ErrorState({ message, onRetry }) {
  return (
    <section
      className="rounded-xl border border-red-200 bg-white px-6 py-16 text-center"
      role="alert"
      aria-live="assertive"
    >
      <h2 className="text-xl font-bold text-slate-800">
        Something went wrong
      </h2>

      <p className="mt-2 text-slate-500">
        {message || "Unable to load members. Please try again."}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 rounded-lg bg-[#254b33] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#183d2b] focus:outline-none focus:ring-2 focus:ring-[#52705b] focus:ring-offset-2"
      >
        Try again
      </button>
    </section>
  );
}

export default ErrorState;