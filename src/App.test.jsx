import { test, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from './App'
import { timeLeft } from './time'

afterEach(cleanup)

test('countdown splits time correctly', () => {
  expect(timeLeft('2027-01-02T01:01:01Z', Date.parse('2027-01-01T00:00:00Z')))
    .toEqual({ days: 1, hours: 1, minutes: 1, seconds: 1 })
})
test('countdown never goes negative', () => {
  expect(timeLeft('2000-01-01').seconds).toBe(0)
})
test('mobile menu opens and closes', () => {
  render(<App />)
  const button = screen.getByRole('button', { name: 'Menu' })
  fireEvent.click(button)
  expect(button.getAttribute('aria-expanded')).toBe('true')
  fireEvent.click(button)
  expect(button.getAttribute('aria-expanded')).toBe('false')
})
