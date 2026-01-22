import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./UserDashboard.module.css";
import { getAuthConfig } from "../../../utils/auth";
import Sidebar from "../../components/Sidebar";

const UserDashboard = () => {
  const [intern, setIntern] = useState(null);

  const fetchIntern = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/interns/",
        getAuthConfig()
      );

      const loggedInEmail = localStorage.getItem("email");

      // find only logged-in user
      const userIntern = res.data.find(
        (i) => i.email === loggedInEmail
      );

      setIntern(userIntern);
    } catch (error) {
      alert("Failed to load intern data");
    }
  };

  useEffect(() => {
    fetchIntern();
  }, []);

  return (
    <div className={style.usermaincontainer}>
      <div className={style.userleftcard}>
        <Sidebar role="user" />
      </div>

      <div className={style.userrightcard}>
        <h2>Intern Details</h2>

        {!intern ? (
          <p>No data found</p>
        ) : (
          <table className={style.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Date of Joining</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>{intern.id}</td>
                <td>{intern.name}</td>
                <td>{intern.email}</td>
                <td>{intern.role}</td>
                <td>{intern.date_of_joining}</td>
              </tr>
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
