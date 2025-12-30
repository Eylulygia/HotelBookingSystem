import axios from "axios";

const ROOMS_API_URL = "/api/rooms";

class RoomService {
  getRooms() {
    return axios.get(ROOMS_API_URL);
  }

  createRoom(room) {
    return axios.post("/api/saveRoom", room);
  }
}

export default new RoomService();
