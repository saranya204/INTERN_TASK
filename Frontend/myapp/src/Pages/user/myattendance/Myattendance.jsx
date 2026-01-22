import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./MyAttendance.module.css";
import { getAuthConfig } from "../../../utils/auth";
import Sidebar from "../../components/Sidebar";

const MyAttendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [status, setStatus] = useState("");
  const [alreadyMarked, setAlreadyMarked] = useState(false);
  const [downloadDate, setDownloadDate] = useState("");
  const [allUsersAttendance, setAllUsersAttendance] = useState([]);
  const [downloadAll, setDownloadAll] = useState(false);

  const userEmail = localStorage.getItem("email");
  const userName = userEmail ? userEmail.split("@")[0] : "User";
  const today = new Date().toISOString().split("T")[0];

  // ✅ Fetch attendance only for logged-in user
  const fetchAttendance = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/attendance/history/",
        getAuthConfig()
      );

      // Filter for logged-in user
      const userAttendance = res.data.filter((a) => a.intern_email === userEmail);
      setAttendance(userAttendance);

      // Check if already marked today
      const markedToday = userAttendance.some((a) => a.date === today);
      setAlreadyMarked(markedToday);

      // Save all users attendance for download if admin wants
      setAllUsersAttendance(res.data);

    } catch (error) {
      alert("Failed to load attendance");
      console.error(error);
    }
  };

  
 // ✅ Mark attendance
const markAttendance = async () => {
  if (!status) {
    alert("Please select Present or Absent");
    return;
  }

  try {
    await axios.post(
      "http://127.0.0.1:8000/api/attendance/mark/",
      {
        date: today,
        status: status,
      },
      getAuthConfig()
    );

    alert("Attendance marked successfully");

    setStatus("");
    setAlreadyMarked(true);
    fetchAttendance();

  } catch (error) {
    if (error.response?.status === 400) {
      alert(error.response.data.error);
    } else if (error.response?.status === 401) {
      alert("Unauthorized. Please login again.");
    } else {
      alert("Server error. Try again later.");
    }
  }
};



  // ✅ Download attendance (single user or all users)
  const downloadAttendance = () => {
    try {
      let dataToDownload = [];

      if (downloadAll) {
        dataToDownload = allUsersAttendance;
      } else {
        dataToDownload = attendance;
      }

      if (downloadDate) {
        dataToDownload = dataToDownload.filter((a) => a.date === downloadDate);
      }

      if (dataToDownload.length === 0) {
        alert("No attendance data to download for selected filters.");
        return;
      }

      // Create CSV content
      let csv = "Name,Email,Date,Time,Status\n";
      dataToDownload.forEach((a) => {
        csv += `${a.intern_name},${a.intern_email},${a.date},${a.marked_time},${a.status}\n`;
      });

      const blob = new Blob([csv], { type: "text/csv" });
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = "attendance.csv";
      link.click();

    } catch (error) {
      console.error(error);
      alert("Download failed. Please try again.");
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  // Count total present days for logged-in user
  const totalPresent = attendance.filter((a) => a.status === "Present").length;

  return (
    <div className={style.maincontainer}>
      <div className={style.leftcard}>
        <Sidebar role="user" />
      </div>

      <div className={style.rightcard}>
        <h2>My Attendance</h2>

        {/* USER INFO */}
        <div className={style.userInfo}>
          <p><strong>Name:</strong> {userName}</p>
          <p><strong>Email:</strong> {userEmail}</p>
          <p><strong>Total Present Days:</strong> {totalPresent}</p>
        </div>

        {/* MARK ATTENDANCE */}
        <div className={style.markBox}>
          <h2>Mark Attendance</h2>
          <div>
            <label htmlFor="">Date:</label>
          <input type="date" value={today} disabled />
<label htmlFor="">Status:</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            disabled={alreadyMarked}
          >
            <option value="">Select Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>

          <button
            onClick={markAttendance}
            disabled={alreadyMarked}
          >
            {alreadyMarked ? "Attendance Marked Today" : "Mark Attendance"}
          </button>
          </div>
        </div>

        {/* DOWNLOAD FILTERS */}
        <div className={style.downloadBox}>
          <h3>Download Attendance</h3>
<div><label>
            <input
              type="checkbox"
              checked={downloadAll}
              onChange={(e) => setDownloadAll(e.target.checked)}
            /> All Users
          </label></div>
          
<div><label>
            Date Filter:
            <input
              type="date"
              value={downloadDate}
              onChange={(e) => setDownloadDate(e.target.value)}
            />
          </label></div>
          
<div> <button onClick={downloadAttendance} className={style.downloadButton}>
            Download CSV
          </button></div>
         
        </div>

        {/* ATTENDANCE TABLE */}
        <div className={style.history}>
          <h3>Attendance Records</h3>
          <table className={style.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.length === 0 ? (
                <tr>
                  <td colSpan="3">No attendance records</td>
                </tr>
              ) : (
                attendance.map((a) => (
                  <tr key={a.id}>
                    <td>{a.date}</td>
                    <td>{a.marked_time}</td>
                    <td className={a.status === "Present" ? style.present : style.absent}>
                      {a.status}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default MyAttendance;
