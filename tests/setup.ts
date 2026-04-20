// Vitest global setup
import { vi } from 'vitest'

// Suppress console.error in tests unless DEBUG=true
if (!process.env.DEBUG) {
  vi.spyOn(console, 'error').mockImplementation(() => {})
}
