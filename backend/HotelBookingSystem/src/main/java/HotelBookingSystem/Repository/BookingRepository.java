package HotelBookingSystem.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import HotelBookingSystem.Entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long>{

}
