export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-blue-100/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-semibold tracking-tight text-slate-900">
            <span className="text-blue-600">AI </span>Cover
            <span className="text-blue-600">Craft</span>
          </span>
        </div>
      </div>
    </header>
  );
}
