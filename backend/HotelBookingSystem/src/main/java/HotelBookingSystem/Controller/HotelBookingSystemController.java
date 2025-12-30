package HotelBookingSystem.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import HotelBookingSystem.Entity.Booking;
import HotelBookingSystem.Entity.Customer;
import HotelBookingSystem.Entity.Payment;
import HotelBookingSystem.Entity.Room;
import HotelBookingSystem.Repository.BookingRepository;
import HotelBookingSystem.Repository.CustomerRepository;
import HotelBookingSystem.Repository.PaymentRepository;
import HotelBookingSystem.Repository.RoomRepository;
//@CrossOrigin ("http://localhost:3000")
@RestController
@RequestMapping("api")
public class HotelBookingSystemController { 
	
	@Autowired
	BookingRepository bRep;
	@Autowired
	CustomerRepository cusRep;
	@Autowired
	RoomRepository roomRep;
	@Autowired
	PaymentRepository payRep;
	
	@GetMapping("customers")
	public List<Customer> getCustomer() {
		return cusRep.findAll();
	}
	@GetMapping("customer/{id}")
	public Optional<Customer> getCustomer(@PathVariable Long id) {
		return cusRep.findById(id);
	}
	@GetMapping("rooms")
	public List<Room> getRooms() {
		return roomRep.findAll(); 
	}
	@GetMapping("room/{id}")
	public Optional<Room> getRoom(@PathVariable Long id) {
		return roomRep.findById(id);
	}
	@PostMapping("saveCustomer") 
	public String saveCustomer(@RequestBody Customer customer) {
		cusRep.save(customer);
		return "Saved!";
	}
	@PostMapping("saveRoom")
	public String saveRoom(@RequestBody Room room) {
		roomRep.save(room);
		return "Saved!";
	}
	@DeleteMapping("deleteCustomer/{id}")
	public String deleteCustomer(@PathVariable Long id) {
		cusRep.deleteById(id);
		return "Deleted!";
	}
	@DeleteMapping("deleteRoom/{id}")
	public String deleteRoom(@PathVariable Long id) {
		roomRep.deleteById(id);
		return "Room Deleted!";
	}
	@GetMapping("payments")
	public List<Payment> getPayments() {
		return payRep.findAll();
	}
	@PostMapping("savePayment/{bookingId}")
	public String savePayment(@PathVariable Long bookingId, @RequestBody Payment payment) {
		payment.setBooking(bRep.findById(bookingId).get());
		payRep.save(payment);
		return "Saved!";
	}
	@DeleteMapping("deletePayment/{id}") 
	public String deletePayment(@PathVariable Long id) {
		payRep.deleteById(id);
		return "Deleted";
	}
	@GetMapping("bookings")
	public List<Booking> getBooking() {
		return bRep.findAll();
	}
	@GetMapping("getBookings")
	public String getBookings() {
		String output="";
		for(Booking b: bRep.findAll()) {
			output+="Booking: <br>"+"ID:"+b.getId()+"<br>Status: "+ b.getBookingStatus()+"<br>Check in date: "+b.getCheckInDate()+"<br>Check out date: "+b.getCheckOutDate()+"<br>"+
					"Customer: <br>"+"ID: "+b.getCustomer().getId()+"<br>Name: "+b.getCustomer().getName()+"<br>Email: "+b.getCustomer().getEmail()
					+"<br>Address: "+b.getCustomer().getAddress()+"<br>"+"<br>";
			output+="<br>";
		}
		return output;
	}
	@DeleteMapping("deleteBooking/{id}")
	public String deleteBooking(@PathVariable Long id) {
		bRep.deleteById(id);
		return "Deleted!";
	}
	@GetMapping("getCustomers")
	public String getCustomers() {
		String output="";
		for(Customer c: cusRep.findAll()) {
			output+="Customer ID: "+c.getId()+"<br>Name: "+c.getName()+
					"<br>Email: "+c.getEmail()+"<br>Address: "+c.getAddress()+"<br>";
			for(Booking b: c.getBookings()) {
				output+="Booking ID: "+b.getId()+"<br>Status: "+b.getBookingStatus()
						+"<br>Check in date: "+b.getCheckInDate()
						+"<br>Check out date: "+b.getCheckOutDate();
				output+="<br>";
			}
			output+="<br>";
		}
		return output;
	}
	@GetMapping("addCustomer/{cusId}/{roomId}/{bookingStatus}/{checkInDate}/{checkOutDate}")
	public String addCustomer(@PathVariable Long cusId,@PathVariable Long roomId,@PathVariable String bookingStatus, @PathVariable String checkInDate, @PathVariable String checkOutDate) {
		Booking b=new Booking();
		b.setCustomer(cusRep.findById(cusId).get());
		b.setRoom(roomRep.findById(roomId).get());
		b.setBookingStatus(bookingStatus);
		b.setCheckInDate(checkInDate);
		b.setCheckOutDate(checkOutDate);
		bRep.save(b);
		return "Added!";
	}
}
