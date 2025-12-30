package HotelBookingSystem.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import HotelBookingSystem.Entity.Room;

public interface RoomRepository extends JpaRepository<Room, Long> {

}
