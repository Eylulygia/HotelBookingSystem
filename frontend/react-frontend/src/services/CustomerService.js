import axios from "axios";

const USERS_REST_API_URL = "/api/customers";

class CustomerService {
  getCustomers() {
    return axios.get(USERS_REST_API_URL);
  }

  createCustomer(customer) {
    return axios.post("/api/saveCustomer", customer);
  }
}

export default new CustomerService();
