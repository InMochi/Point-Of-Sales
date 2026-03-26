import Sidebar from "../components/Sidebar";

export default function LandingPage() {

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Welcome to CRM Dashboard
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Manage your customers, employees, orders, and products with ease. 
            Simple, fast, and powerful.
          </p>
        </div>
      </main>
    </div>
  );
}
