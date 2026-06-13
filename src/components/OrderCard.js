function OrderCard({
  order,
  deleteOrder,
  updateStatus,
}) {
  return (
    <div className="card">
      <h3>
        Order ID :
        {order.id}
      </h3>

      <p>
        Customer :
        {order.customerName}
      </p>

      <p>
        Product :
        {order.product}
      </p>

      <p>
        Quantity :
        {order.quantity}
      </p>

      <p>
        Status :
        {order.status}
      </p>

      <select
        value={order.status}
        onChange={(e) =>
          updateStatus(
            order.id,
            e.target.value
          )
        }
      >
        <option>
          Order Placed
        </option>

        <option>
          Packed
        </option>

        <option>
          Shipped
        </option>

        <option>
          Delivered
        </option>
      </select>

      <br />
      <br />

      <button
        onClick={() =>
          deleteOrder(order.id)
        }
      >
        Delete Order
      </button>
    </div>
  );
}

export default OrderCard;