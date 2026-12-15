import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-warm-ivory text-charcoal md:flex">
      <Sidebar />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Navbar />
        <main className="w-full flex-1 px-6 pt-7 pb-10 sm:px-8 md:px-8 md:pt-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
