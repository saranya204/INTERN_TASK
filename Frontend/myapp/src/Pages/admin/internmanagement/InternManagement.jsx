import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./InternManagement.module.css";
import { getAuthConfig } from "../../../utils/auth";
import Sidebar from "../../components/Sidebar";


const InternManagement = () => {
  const [interns, setInterns] = useState([]);
  const [roles, setRoles] = useState([]);

  const [newIntern, setNewIntern] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dateOfJoining, setDateOfJoining] = useState("");
  const [role, setRole] = useState("");
const[editIntern,setEditIntern]=useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

   const openEdit = (i) => {
  setIsEditing(true);
  setEditId(i.id);
  setEditIntern(i);
  setNewIntern(i.name);
  setEmail(i.email);
  setRole(i.role);
  setDateOfJoining(i.date_of_joining);
};
// Fetch edit intern
const updateIntern = async () => {
  try {
    await axios.put(
      `http://127.0.0.1:8000/api/intern/update/${editId}/`,
      {
        name: newIntern,
        email: email,
        role: role,
        date_of_joining: dateOfJoining,
      },
      getAuthConfig()
    );

    alert("Intern updated successfully");

    // reset form
    setIsEditing(false);
    setEditId(null);
    setEditIntern(null);
    setNewIntern("");
    setEmail("");
    setRole("");
    setDateOfJoining("");
    setPassword("");

    fetchInterns();
  } catch (error) {
    console.log(error.response?.data);
    alert("Error updating intern");
  }
};

  const fetchInterns = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/api/interns/",
      getAuthConfig()
    );
    setInterns(res.data);
  };

  const fetchRoles = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/api/roles/",
      getAuthConfig()
    );
    setRoles(res.data);
  };

  const addIntern = async () => {
  if (!newIntern || !email || !password || !dateOfJoining || !role) {
    alert("Please fill all fields");
    return;
  }

  try {
    await axios.post(
      "http://127.0.0.1:8000/api/intern/create/",
      {
        name: newIntern,
        email,
        password,
        date_of_joining: dateOfJoining,
        role,
      },
      getAuthConfig()
    );

    alert("Intern added successfully");

    // reset form
    setNewIntern("");
    setEmail("");
    setPassword("");
    setDateOfJoining("");
    setRole("");
    fetchInterns();
  } catch (error) {
    console.log("ADD INTERN ERROR:", error.response?.data);
    alert(
      error.response?.data?.email ||
      error.response?.data?.error ||
      "Failed to add intern"
    );
  }
};


  const deleteIntern = async (id) => {
    await axios.delete(
      `http://127.0.0.1:8000/api/intern/delete/${id}/`,
      getAuthConfig()
    );
    fetchInterns();
  };

  useEffect(() => {
    fetchInterns();
    fetchRoles();
  }, []);

  return (
    <>
    <div className={style.adminmaincontainer} >
    <div className={style.adminleftcard}> <Sidebar role="admin"/></div>
   
   <div className={style.adminrightcard}>
      <h2>Intern Management</h2>

      {/* Add Intern Form */}
      <input placeholder="Name" value={newIntern} onChange={(e) => setNewIntern(e.target.value)} />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input type="date" value={dateOfJoining} onChange={(e) => setDateOfJoining(e.target.value)} />

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="">Select Role</option>
        {roles.map((r, i) => (
          <option key={i} value={r}>
            {r}
          </option>
        ))}
      </select>

      {/* <button onClick={addIntern}>Add Intern</button> */}
       <button
        className={style.markButton}
        onClick={isEditing ? updateIntern : addIntern}
      >
        {isEditing ? "Update Intern" : "Add Intern"}
      </button>
      {isEditing && (
        <button
          className={style.cancelBtn}
          onClick={() => {
            setIsEditing(false);
            setEditId(null);
            setEditIntern(null);
      
            setNewIntern("");
            setEmail("");
            setPassword("");
            setRole("");
            setDateOfJoining("");
          }}
        >
          Cancel
        </button>
      )}

      {/* Intern Table */}
      <h2 className={style.tableheader}>Intern Details</h2>
      <table className={style.table}>
        <thead className={style.tableHead}>
                              <tr className={style.tableRow}>
                                <th className={style.tableHeader}>SI.NO</th>
                                <th className={style.tableHeader}>Intern</th>
                                <th className={style.tableHeader}>Intern Email</th>
                      
                                <th className={style.tableHeader}>Role</th>
                                    <th className={style.tableHeader}>Date</th>
                            
                                <th className={style.tableHeader}>Action</th>
                              </tr>
                            </thead>
        <tbody>
          {interns.map((i) => (
              <tr key={i.id} className={style.internrow}>
                      <td>{i.id}</td>
                      <td>{i.name}</td>
                      <td>{i.email}</td>
                      <td>{i.role}</td>
                      <td>{i.date_of_joining}</td>
                     
                      <td className={style.actionButtons}>
                        <button className={style.editBtn} onClick={() => openEdit(i)}>Edit</button>
  
         
                <button onClick={() => deleteIntern(i.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      </div>
    </>
  );
};

export default InternManagement;
