import { useState, type FormEvent } from "react"

export function EventLanding() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    // Placeholder: real validation comes from sprint item #1
    console.log("RSVP submitted", { name, email })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-100">
      <header className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="text-sm font-medium tracking-wide text-violet-400 uppercase">
          Ai /abs · Codex Meetup
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Codex Lab · San Salvador
        </h1>
        <p className="mt-4 text-lg text-zinc-400">
          Meetup hands-on para builders. Aprendé a ordenar backlog, conectar
          plugins y dejar que Codex ejecute un cambio chico con evidencia.
        </p>
        <p className="mt-2 text-sm text-zinc-500">
          Sábado 14 de junio · 10:00 · San Salvador
        </p>
      </header>

      <main className="mx-auto max-w-md px-6 pb-20">
        <section
          aria-labelledby="rsvp-heading"
          className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6"
        >
          <h2 id="rsvp-heading" className="text-xl font-semibold">
            Reservá tu lugar
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Cupos limitados. Te mandamos recordatorio por correo.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium">
                Nombre
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium">
                Correo
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm"
                placeholder="vos@ejemplo.com"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-500"
            >
              Confirmar RSVP
            </button>
          </form>
        </section>
      </main>

      <footer className="border-t border-zinc-800 py-8 text-center text-sm text-zinc-500">
        <p>Repo de práctica para Codex Meetup #01 · Ai /abs</p>
      </footer>
    </div>
  )
}
