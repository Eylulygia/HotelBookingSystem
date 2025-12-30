import React from "react";
import BookingService from "../services/BookingService";
import CustomerService from "../services/CustomerService";
import RoomService from "../services/RoomService";

class BookingComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      bookings: [],
      customers: [],
      rooms: [],
      error: null,
      success: null,
      customerForm: { name: "", email: "", address: "" },
      roomForm: {
        roomType: "",
        availabilityStatus: "AVAILABLE",
        pricePerNight: "",
      },
      bookingForm: {
        customerId: "",
        roomId: "",
        bookingStatus: "PENDING",
        checkInDate: "",
        checkOutDate: "",
      },
    };
  }

  componentDidMount() {
    this.loadData();
  }

  loadData = () => {
    BookingService.getBookings()
      .then((response) => this.setState({ bookings: response.data, error: null }))
      .catch(() => this.setState({ error: "Booking verisi alınamadı." }));

    CustomerService.getCustomers()
      .then((response) => this.setState({ customers: response.data, error: null }))
      .catch(() => this.setState({ error: "Customer verisi alınamadı." }));

    RoomService.getRooms()
      .then((response) => this.setState({ rooms: response.data, error: null }))
      .catch(() => this.setState({ error: "Room verisi alınamadı." }));
  };

  handleCustomerChange = (e) => {
    const { name, value } = e.target;
    this.setState((prev) => ({
      customerForm: { ...prev.customerForm, [name]: value },
    }));
  };

  handleRoomChange = (e) => {
    const { name, value } = e.target;
    this.setState((prev) => ({
      roomForm: { ...prev.roomForm, [name]: value },
    }));
  };

  handleBookingChange = (e) => {
    const { name, value } = e.target;
    this.setState((prev) => ({
      bookingForm: { ...prev.bookingForm, [name]: value },
    }));
  };

  submitCustomer = (e) => {
    e.preventDefault();
    const { customerForm } = this.state;
    CustomerService.createCustomer(customerForm)
      .then(() => {
        this.setState({
          customerForm: { name: "", email: "", address: "" },
          success: "Customer eklendi.",
          error: null,
        });
        this.loadData();
      })
      .catch(() => this.setState({ error: "Customer eklenemedi." }));
  };

  submitRoom = (e) => {
    e.preventDefault();
    const { roomForm } = this.state;
    const payload = {
      ...roomForm,
      pricePerNight: Number(roomForm.pricePerNight) || 0,
    };
    RoomService.createRoom(payload)
      .then(() => {
        this.setState({
          roomForm: { roomType: "", availabilityStatus: "AVAILABLE", pricePerNight: "" },
          success: "Room eklendi.",
          error: null,
        });
        this.loadData();
      })
      .catch(() => this.setState({ error: "Room eklenemedi." }));
  };

  submitBooking = (e) => {
    e.preventDefault();
    const { bookingForm } = this.state;
    BookingService.createBooking(bookingForm)
      .then(() => {
        this.setState({
          bookingForm: {
            customerId: "",
            roomId: "",
            bookingStatus: "PENDING",
            checkInDate: "",
            checkOutDate: "",
          },
          success: "Booking eklendi.",
          error: null,
        });
        this.loadData();
      })
      .catch(() => this.setState({ error: "Booking eklenemedi." }));
  };

  renderTableSection(title, headers, rows, emptyMessage) {
    return (
      <div className="panel">
        <div className="panel-header">
          <h2>{title}</h2>
        </div>
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                {headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={headers.length} className="text-muted">
                    {emptyMessage}
                  </td>
                </tr>
              ) : (
                rows
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  render() {
    const { bookings, customers, rooms, error, success, customerForm, roomForm, bookingForm } = this.state;

    const bookingRows = bookings.map((booking) => (
      <tr key={booking.id}>
        <td>{booking.id}</td>
        <td>{booking.bookingStatus}</td>
        <td>{booking.checkInDate}</td>
        <td>{booking.checkOutDate}</td>
        <td>{booking.customer?.id}</td>
        <td>{booking.room?.id}</td>
      </tr>
    ));

    const customerRows = customers.map((customer) => (
      <tr key={customer.id}>
        <td>{customer.id}</td>
        <td>{customer.name}</td>
        <td>{customer.email}</td>
        <td>{customer.address}</td>
      </tr>
    ));

    const roomRows = rooms.map((room) => (
      <tr key={room.id}>
        <td>{room.id}</td>
        <td>{room.availabilityStatus}</td>
        <td>{room.pricePerNight}</td>
        <td>{room.roomType}</td>
      </tr>
    ));

    return (
      <div className="page">
        <div className="hero">
          <div>
            <p className="eyebrow">Hotel Dashboard</p>
            <h1>Booking & Guest Management</h1>
            <p className="muted">Rezervasyon, müşteri ve oda yönetimini tek ekranda yapın.</p>
          </div>
        </div>

        <div className="notifications">
          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}
        </div>

        <div className="grid">
          {this.renderTableSection(
            "Booking List",
            ["Booking Id", "Status", "Check In", "Check Out", "Customer", "Room"],
            bookingRows,
            "Henüz booking yok."
          )}
          {this.renderTableSection(
            "Customer List",
            ["Id", "Name", "Email", "Address"],
            customerRows,
            "Henüz customer yok."
          )}
          {this.renderTableSection(
            "Room List",
            ["Id", "Availability", "Price/Night", "Type"],
            roomRows,
            "Henüz room yok."
          )}
        </div>

        <div className="grid">
          <div className="panel form-panel">
            <div className="panel-header">
              <h2>Add Customer</h2>
            </div>
            <form onSubmit={this.submitCustomer} className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Name</label>
                <input
                  name="name"
                  value={customerForm.name}
                  onChange={this.handleCustomerChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={customerForm.email}
                  onChange={this.handleCustomerChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label">Address</label>
                <input
                  name="address"
                  value={customerForm.address}
                  onChange={this.handleCustomerChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="col-12 text-end">
                <button type="submit" className="btn btn-primary">
                  Add Customer
                </button>
              </div>
            </form>
          </div>

          <div className="panel form-panel">
            <div className="panel-header">
              <h2>Add Room</h2>
            </div>
            <form onSubmit={this.submitRoom} className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Room Type</label>
                <input
                  name="roomType"
                  value={roomForm.roomType}
                  onChange={this.handleRoomChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Availability</label>
                <select
                  name="availabilityStatus"
                  value={roomForm.availabilityStatus}
                  onChange={this.handleRoomChange}
                  className="form-select"
                >
                  <option value="AVAILABLE">AVAILABLE</option>
                  <option value="BOOKED">BOOKED</option>
                  <option value="MAINTENANCE">MAINTENANCE</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Price Per Night</label>
                <input
                  type="number"
                  name="pricePerNight"
                  value={roomForm.pricePerNight}
                  onChange={this.handleRoomChange}
                  className="form-control"
                  required
                  min="0"
                />
              </div>
              <div className="col-12 text-end">
                <button type="submit" className="btn btn-primary">
                  Add Room
                </button>
              </div>
            </form>
          </div>

          <div className="panel form-panel">
            <div className="panel-header">
              <h2>Add Booking</h2>
            </div>
            <form onSubmit={this.submitBooking} className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Customer</label>
                <select
                  name="customerId"
                  value={bookingForm.customerId}
                  onChange={this.handleBookingChange}
                  className="form-select"
                  required
                >
                  <option value="">Seçiniz</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      #{c.id} - {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Room</label>
                <select
                  name="roomId"
                  value={bookingForm.roomId}
                  onChange={this.handleBookingChange}
                  className="form-select"
                  required
                >
                  <option value="">Seçiniz</option>
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      #{r.id} - {r.roomType}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Status</label>
                <select
                  name="bookingStatus"
                  value={bookingForm.bookingStatus}
                  onChange={this.handleBookingChange}
                  className="form-select"
                >
                  <option value="PENDING">PENDING</option>
                  <option value="CONFIRMED">CONFIRMED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Check In Date</label>
                <input
                  type="date"
                  name="checkInDate"
                  value={bookingForm.checkInDate}
                  onChange={this.handleBookingChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Check Out Date</label>
                <input
                  type="date"
                  name="checkOutDate"
                  value={bookingForm.checkOutDate}
                  onChange={this.handleBookingChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="col-12 text-end">
                <button type="submit" className="btn btn-primary">
                  Add Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }
}

export default BookingComponent;
