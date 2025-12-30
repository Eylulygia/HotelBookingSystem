package HotelBookingSystem.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import HotelBookingSystem.Entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

}
