export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-50 w-[min(90vw,420px)] -translate-x-1/2 rounded-3xl bg-slate-950 px-5 py-4 text-center text-sm font-semibold text-white shadow-2xl shadow-slate-900/30">
      {message}
    </div>
  );
}
