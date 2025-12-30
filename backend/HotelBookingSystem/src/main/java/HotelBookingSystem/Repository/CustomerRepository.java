package HotelBookingSystem.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import HotelBookingSystem.Entity.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Long>{

}
