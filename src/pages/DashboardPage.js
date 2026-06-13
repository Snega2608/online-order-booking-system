import Navbar from "../components/Navbar";
import Dashboard from "../components/Dashboard";

function DashboardPage() {
  return (
    <>
      <Navbar />

      <div className="container">
        <Dashboard />
      </div>
    </>
  );
}

export default DashboardPage;