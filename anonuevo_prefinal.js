class Passenger {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
}

class Flight {
  constructor(flightNumber, origin, destination, departureTime, seatsAvailable) {
    this.flightNumber = flightNumber;
    this.origin = origin;
    this.destination = destination;
    this.departureTime = departureTime;
    this.seatsAvailable = seatsAvailable;
  }

  bookSeat() {
    if (this.seatsAvailable > 0) {
      this.seatsAvailable--;
      return true;
    }
    return false;
  }
}

class Booking {
  constructor(passenger, flight) {
    this.passenger = passenger;
    this.flight = flight;
    this.status = 'pending';
  }

  confirmBooking() {
    if (this.flight.bookSeat()) {
      this.status = 'confirmed';
      console.log(`Booking confirmed for ${this.passenger.name} on flight ${this.flight.flightNumber}`);
    } else {
      this.status = 'failed';
      console.log(`Booking failed for ${this.passenger.name}. No seats available.`);
    }
  }
}

// Example Usage:

const passenger1 = new Passenger("Alice Johnson", "alice@example.com");
const flight1 = new Flight("AA123", "New York", "Los Angeles", "2025-10-10T10:00:00", 2);

const booking1 = new Booking(passenger1, flight1);
booking1.confirmBooking();  // Booking confirmed

const passenger2 = new Passenger("Bob Smith", "bob@example.com");
const booking2 = new Booking(passenger2, flight1);
booking2.confirmBooking();  // Booking confirmed

const passenger3 = new Passenger("Charlie Brown", "charlie@example.com");
const booking3 = new Booking(passenger3, flight1);
booking3.confirmBooking();  // Booking failed, no seats left
