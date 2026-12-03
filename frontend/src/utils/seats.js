export function getSeatKey(row, seat) {
  return `${row}-${seat}`
}

export function getOccupiedSeats(tickets) {
  return new Set(
    tickets.flatMap((ticket) => ticket.seats.map(({ row, seat }) => getSeatKey(row, seat))),
  )
}
