import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { EventLanding } from "./event-landing"

describe("EventLanding", () => {
  it("renders the event title and RSVP form", () => {
    render(<EventLanding />)

    expect(screen.getByRole("heading", { name: /codex lab/i })).toBeTruthy()
    expect(screen.getByLabelText(/nombre/i)).toBeTruthy()
    expect(screen.getByLabelText(/correo/i)).toBeTruthy()
  })
})
