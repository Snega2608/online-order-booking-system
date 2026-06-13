import Navbar from "../components/Navbar";
import OrderForm from "../components/OrderForm";

function Orders() {
  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Place Order</h1>

        <OrderForm />
      </div>
    </>
  );
}

export default Orders;