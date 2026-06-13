function Dashboard() {
  const orders = JSON.parse(
    localStorage.getItem("orders")
  ) || [];

  const totalOrders = orders.length;

  const deliveredOrders =
    orders.filter(
      (order) =>
        order.status === "Delivered"
    ).length;

  const pendingOrders =
    totalOrders - deliveredOrders;

  return (
    <div className="dashboard">
      <div className="dashboard-card">
        <h2>{totalOrders}</h2>
        <p>Total Orders</p>
      </div>

      <div className="dashboard-card">
        <h2>{deliveredOrders}</h2>
        <p>Delivered Orders</p>
      </div>

      <div className="dashboard-card">
        <h2>{pendingOrders}</h2>
        <p>Pending Orders</p>
      </div>
    </div>
  );
}

export default Dashboard;