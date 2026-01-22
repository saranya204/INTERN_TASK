import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styles from "./Sidebar.module.css";

const Sidebar = ({ role }) => {
  const navigate = useNavigate();

  // ✅ fallback: get role from localStorage
  const userRole = role || localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className={styles.sidebar}>
      {/* TITLE */}
      <h2 className={styles.title}>
        {userRole === "admin" ? "Admin Panel" : "User Panel"}
      </h2>

      <nav className={styles.menu}>
        {/* ADMIN MENU */}
        {userRole === "admin" && (
          <>
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                isActive ? styles.active : styles.link
              }
            >
              Intern Management
            </NavLink>

            <NavLink
              to="/admin/attendance"
              className={({ isActive }) =>
                isActive ? styles.active : styles.link
              }
            >
              Attendance Management
            </NavLink>
          </>
        )}

        {/* USER MENU */}
        {userRole === "user" && (
          <>
            <NavLink
              to="/user"
              end
              className={({ isActive }) =>
                isActive ? styles.active : styles.link
              }
            >
              Intern Data
            </NavLink>

            <NavLink
              to="/user/attendance"
              className={({ isActive }) =>
                isActive ? styles.active : styles.link
              }
            >
              Attendance History
            </NavLink>
          </>
        )}
      </nav>

      <button className={styles.logout} onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
