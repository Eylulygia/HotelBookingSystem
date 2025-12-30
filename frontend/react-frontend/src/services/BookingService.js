import axios from "axios";

const BOOKINGS_API_URL = "/api/bookings";

class BookingService {
  getBookings() {
    return axios.get(BOOKINGS_API_URL);
  }

  createBooking({ customerId, roomId, bookingStatus, checkInDate, checkOutDate }) {
    const path = `/api/addCustomer/${customerId}/${roomId}/${bookingStatus}/${checkInDate}/${checkOutDate}`;
    return axios.get(path);
  }
}

export default new BookingService();
