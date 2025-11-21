import { Link, useLocation } from "react-router-dom";
import { MdDashboard, MdShoppingCart, MdPeople, MdInventory } from "react-icons/md";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/home", icon: <MdDashboard size={20} /> },
    { name: "Produtos",  path: "/produtos", icon: <MdInventory size={20} /> },
    { name: "Pedidos",   path: "/pedidos",  icon: <MdShoppingCart size={20} /> },
    { name: "Usuários",  path: "/usuarios", icon: <MdPeople size={20} /> },
  ];

  return (
    <div className="h-screen w-60 bg-gray-100 border-r border-gray-300 p-4 flex flex-col">

      {/* Título */}
      <h1 className="text-xl font-semibold mb-6">Dashboard</h1>

      {/* Menu */}
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const active = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3 px-3 py-2 rounded-md transition
                ${active ? "bg-white shadow-sm font-semibold" : "hover:bg-gray-200"}
              `}
            >
              {item.icon}
              {item.name}
            </Link>
          );
        })}
      </nav>

    </div>
  );
}

export default Sidebar;
