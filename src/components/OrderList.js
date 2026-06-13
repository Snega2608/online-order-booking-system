import OrderCard from "./OrderCard";

function OrderList({
  orders,
  deleteOrder,
  updateStatus,
}) {
  return (
    <div>
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          deleteOrder={deleteOrder}
          updateStatus={updateStatus}
        />
      ))}
    </div>
  );
}

export default OrderList;