import { useMemo, useState } from 'react'
import './App.css'

const ROWS = 6
const COLUMNS = 4
const PRICE_PER_SEAT = 100

// Pre-booked seats that cannot be selected.
const BOOKED_SEATS = [1, 2, 3]

export default function App() {
  const [selectedSeats, setSelectedSeats] = useState([])

  const total = useMemo(() => selectedSeats.length * PRICE_PER_SEAT, [selectedSeats])

  const toggleSeat = (seatNumber) => {
    if (BOOKED_SEATS.includes(seatNumber)) return

    setSelectedSeats((prev) =>
      prev.includes(seatNumber) ? prev.filter((s) => s !== seatNumber) : [...prev, seatNumber],
    )
  }

  return (
    <div className="app">
      <header className="header">
        <span className="logo" role="img" aria-label="Bus">
          🚌
        </span>
        <h1>Bus Ticket Booking</h1>
      </header>

      <div className="seat-grid">
        {Array.from({ length: ROWS * COLUMNS }, (_, index) => {
          const seatNumber = index + 1
          const isBooked = BOOKED_SEATS.includes(seatNumber)
          const isSelected = selectedSeats.includes(seatNumber)

          const seatClass = isBooked
            ? 'seat booked'
            : isSelected
            ? 'seat selected'
            : 'seat available'

          return (
            <button
              key={seatNumber}
              type="button"
              className={seatClass}
              onClick={() => toggleSeat(seatNumber)}
              disabled={isBooked}
            >
              {seatNumber}
            </button>
          )
        })}
      </div>

      <div className="footer">
        <div className="total">Total: ₹{total}</div>
        <button className="book-button" type="button" disabled={selectedSeats.length === 0}>
          Book Now
        </button>
      </div>
    </div>
  )
}
