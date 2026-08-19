function findBooking(bookings, date, room, slot) {
  return bookings.find(function (b) {
    return b.date === date && b.room === room && b.slot === slot;
  });
}
