
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <header className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Assessment Hub
          </p>

          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">
            Welcome to Assessment Hub
          </h1>

          <p className="mt-4 text-lg text-slate-500">
            A simple platform for conducting and managing examinations.
          </p>
        </header>

        {/* Role selection */}
        <section>
          <h2 className="mb-8 text-center text-2xl font-semibold text-slate-800">
            Choose your role
          </h2>

          <div className="grid gap-8 md:grid-cols-2">

            {/* Student Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-3xl">
                🎓
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Student
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Access your examinations, view questions,
                upload answer sheets and check your results.
              </p>

              <div className="mt-6 inline-block rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                Student Portal
              </div>
            </div>

            {/* Teacher Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-3xl">
                👨‍🏫
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Teacher
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Create examinations, manage questions,
                review student submissions and assign marks.
              </p>

              <div className="mt-6 inline-block rounded-lg bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700">
                Teacher Portal
              </div>
            </div>

          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-slate-400">
          © 2026 Assessment Hub. All rights reserved.
        </footer>

      </div>
    </main>
  );
}
