import { useState, useEffect } from "react";
import OrderList from "./OrderList";

function OrderForm() {
  const [customerName, setCustomerName] =
    useState("");

  const [product, setProduct] =
    useState("");

  const [quantity, setQuantity] =
    useState("");

  const [orders, setOrders] = useState(() => {
    const saved =
      localStorage.getItem("orders");

    return saved
      ? JSON.parse(saved)
      : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );
  }, [orders]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !customerName ||
      !product ||
      !quantity
    ) {
      alert("Fill all fields");
      return;
    }

    const newOrder = {
      id: "ORD" + Date.now(),
      customerName,
      product,
      quantity,
      status: "Order Placed",
    };

    setOrders([
      ...orders,
      newOrder,
    ]);

    setCustomerName("");
    setProduct("");
    setQuantity("");
  };

  const deleteOrder = (id) => {
    setOrders(
      orders.filter(
        (order) =>
          order.id !== id
      )
    );
  };

  const updateStatus = (
    id,
    status
  ) => {
    const updatedOrders =
      orders.map((order) =>
        order.id === id
          ? {
              ...order,
              status,
            }
          : order
      );

    setOrders(updatedOrders);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) =>
            setCustomerName(
              e.target.value
            )
          }
        />

        <select
          value={product}
          onChange={(e) =>
            setProduct(
              e.target.value
            )
          }
        >
          <option value="">
            Select Product
          </option>

          <option>
            Smart Watch
          </option>

          <option>
            Bluetooth Speaker
          </option>

          <option>
            Headphones
          </option>

          <option>
            Mobile Cover
          </option>

          <option>
            Power Bank
          </option>
        </select>

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) =>
            setQuantity(
              e.target.value
            )
          }
        />

        <button type="submit">
          Place Order
        </button>
      </form>

      <OrderList
        orders={orders}
        deleteOrder={deleteOrder}
        updateStatus={updateStatus}
      />
    </>
  );
}

export default OrderForm;