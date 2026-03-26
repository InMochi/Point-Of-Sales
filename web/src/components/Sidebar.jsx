import { Link } from "react-router-dom";

export default function Sidebar() {

  const handleLogout = () => {
    localStorage.removeItem("token")

    window.location.reload();
  }

  return (
    <aside className="w-64 bg-slate-800 text-white min-h-screen p-4 hidden md:block">
      <h1 className="text-xl font-bold mb-6">Panel</h1>
      <div className="flex flex-col gap-2">
        <Link to="/" className="hover:text-blue-500 transition-colors">Dashboard</Link>
        <Link to="/dashboard" className="hover:text-blue-500 transition-colors">Office</Link>
        <Link to="/employee" className="hover:text-blue-500 transition-colors">Employee</Link>
        <Link to="/product" className="hover:text-blue-500 transition-colors">Product</Link>
        <Link to="/productl" className="hover:text-blue-500 transition-colors">ProductLine</Link>
        <Link to="/customer" className="hover:text-blue-500 transition-colors">Customer</Link>
        <Link to="/order" className="hover:text-blue-500 transition-colors">Order</Link>
        <Link to="/payment" className="hover:text-blue-500 transition-colors">Transaction</Link>

        {localStorage.getItem("token") ? (
          <button 
            onClick={handleLogout} 
            className="text-left text-red-500 hover:text-red-700 transition-colors"
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="hover:text-blue-500 transition-colors">
            Login
          </Link> 
        )}
      </div>

    </aside>
  );
}
