package HotelBookingSystem;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import HotelBookingSystem.Repository.BookingRepository;
import HotelBookingSystem.Repository.CustomerRepository;

@SpringBootApplication
public class HotelBookingSystemApplication implements CommandLineRunner{

	public static void main(String[] args) {
		SpringApplication.run(HotelBookingSystemApplication.class, args);
	}
	
//	CustomerRepository cusRep;
	@Autowired
	BookingRepository bookRep;
	@Override
	public void run(String... args) throws Exception {
		
//		this.cusRep.save(new Customer());
		
	}
}
