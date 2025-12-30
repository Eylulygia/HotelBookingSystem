// import React from "react";
// import CustomerService from "../services/CustomerService";

// class CustomerComponent extends React.Component{
//     constructor(props) {
//         super(props)
//         this.state = {
//             customers:[]
//         }
//     }
//     componentDidMount() {
//         CustomerService.getCustomers().then((response) => {
//             this.setState({customers: response.data})
//         });
//     }
//     render() {
//         return (
//             <div>
//                 <h1 className="text.center"> Customers List</h1>
//                 <table className="table table-striped">
//                     <thead>
//                         <tr>
//                             <td> Customer Id</td>
//                             <td> Customer Name</td>
//                             <td>Customer Email</td>
//                             <td>Customer Address</td>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {
//                             this.state.customers.map (
//                                 customer =>
//                                     <tr key={customer.id}>
//                                          <td>{customer.id}</td>
//                                          <td>{customer.name}</td>
//                                          <td>{customer.email}</td>
//                                          <td>{customer.address}</td>

//                                     </tr>
//                             )
//                         }
//                         {
//                      }
//                     </tbody>
//                 </table>
//             </div>
            
//         )
//     }
//  }

//  export default CustomerComponent;