import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: "/admin", icon: "🏬", label: "Stores" },
    { path: "/admin/users", icon: "👥", label: "Users" },
  ];

  return (
    <div className="bg-light text-dark vh-100 shadow-sm" style={{ width: "250px" }}>
      
      {/* Header */}
      <div className="p-3 border-bottom">
        <h4 className="m-0">Admin Panel</h4>
      </div>

      {/* Sidebar Menu */}
      <nav className="nav flex-column p-2">

        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link d-flex align-items-center py-3 px-3 rounded ${
                isActive ? "bg-primary text-white" : "text-dark"
              }`}
              style={{
                textDecoration: "none",
                fontSize: "1rem",
                fontWeight: "500",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = "#e9ecef";
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <span className="me-3" style={{ fontSize: "1.3rem" }}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
        
      </nav>

    </div>
  );
};

export default Sidebar;
