export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between border-b border-slate-800 px-8 py-5">
        <h1 className="text-2xl font-bold text-cyan-400">NodeWatcher</h1>

        <div className="flex items-center gap-6">
          <a href="/signin" className="text-slate-300 hover:text-white">
            Sign In
          </a>
          <a
            href="/signup"
            className="rounded-lg bg-cyan-500 px-5 py-2 font-semibold text-slate-950 hover:bg-cyan-400"
          >
            Sign Up
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="mx-auto max-w-6xl px-8 py-24">
        <div className="max-w-3xl">
          <p className="mb-4 font-semibold uppercase tracking-widest text-cyan-400">
            IoT Device Monitoring Platform
          </p>

          <h2 className="text-5xl font-bold leading-tight md:text-6xl">
            Monitor Your Devices.
            <span className="text-cyan-400"> Stay Ahead of Issues.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            NodeWatcher helps you monitor IoT devices, track sensor readings,
            and detect unusual activity through real-time alerts.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="/signup"
              className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
            >
              Get Started
            </a>

            <a
              href="#features"
              className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-white hover:bg-slate-800"
            >
              Explore Features
            </a>
          </div>
        </div>

        {/* Features */}
        <section id="features" className="mt-28 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-7">
            <div className="text-3xl">📡</div>
            <h3 className="mt-4 text-xl font-semibold">Device Monitoring</h3>
            <p className="mt-3 leading-7 text-slate-400">
              Keep track of connected IoT devices and monitor their activity
              from one central platform.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-7">
            <div className="text-3xl">🌡️</div>
            <h3 className="mt-4 text-xl font-semibold">Sensor Readings</h3>
            <p className="mt-3 leading-7 text-slate-400">
              Monitor temperature, humidity, and other sensor measurements to
              understand device conditions.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-7">
            <div className="text-3xl">🚨</div>
            <h3 className="mt-4 text-xl font-semibold">Smart Alerts</h3>
            <p className="mt-3 leading-7 text-slate-400">
              Receive alerts when sensor readings exceed configured limits or
              unusual activity is detected.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 border-t border-slate-800 py-8 text-center text-sm text-slate-500">
          © 2026 NodeWatcher. IoT monitoring made simpler.
        </footer>
      </main>
    </div>
  );
}
