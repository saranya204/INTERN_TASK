import React, { useEffect, useState } from "react";
import axios from "axios";
import { getAuthConfig } from "../../../utils/auth";
import adminattenstyle from "./AttendanceManagement.module.css";
import Sidebar from "../../components/Sidebar";

const AttendanceManagement = () => {
  const [attendanceList, setAttendanceList] = useState([]);
  const [status, setStatus] = useState("Present");
  const [date, setDate] = useState("");
  const [selectedIntern, setSelectedIntern] = useState(""); // Mark attendance
  const [downloadIntern, setDownloadIntern] = useState(""); // Download filter
  const [interns, setInterns] = useState([]);
  const [downloadDate, setDownloadDate] = useState("");

  // ===== Mark Attendance =====
  const markAttendance = async () => {
    if (!selectedIntern || !date) {
      alert("Select intern and date");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/attendance/mark/",
        { intern: selectedIntern, status, date },
        getAuthConfig()
      );

      alert("Attendance marked successfully");
      fetchAttendance();
      setSelectedIntern("");
      setStatus("Present");
      setDate("");
    } catch (error) {
      if (error.response?.status === 400) {
        alert(error.response.data.error || "Attendance already marked");
      } else {
        alert("Server error. Try again");
      }
    }
  };

  // ===== Fetch Attendance =====
  const fetchAttendance = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/api/attendance/history/",
      getAuthConfig()
    );
    setAttendanceList(res.data);
  };

  // ===== Delete Attendance =====
  const deleteAttendance = async (id) => {
    await axios.delete(
      `http://127.0.0.1:8000/api/attendance/delete/${id}/`,
      getAuthConfig()
    );
    fetchAttendance();
  };

  // ===== Fetch Interns =====
  const fetchInterns = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/interns/", getAuthConfig());
      setInterns(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // ===== Download Attendance with Filters =====
  const downloadAttendance = async () => {
    try {
      const params = {};
      if (downloadIntern && downloadIntern !== "") params.intern_id = downloadIntern;
      if (downloadDate && downloadDate !== "") params.date = downloadDate;

      const response = await axios.get(
        "http://127.0.0.1:8000/api/attendance/download/",
        {
          ...getAuthConfig(),
          params,
          responseType: "blob",
        }
      );

      const blob = new Blob([response.data], { type: "text/csv" });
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
    fetchInterns();
  }, []);

  return (
    <div className={adminattenstyle.maincontainer}>
      <div className={adminattenstyle.leftcard}>
        <Sidebar role="admin" />
      </div>

      <div className={adminattenstyle.formSection}>
        {/* ===== Mark Attendance ===== */}
         <div className={adminattenstyle.mark}>
        <h2>Mark Attendance</h2>
        <label className={adminattenstyle.label}>Intern</label>
        <select
          className={adminattenstyle.select}
          value={selectedIntern}
          onChange={(e) => setSelectedIntern(e.target.value)}
        >
          <option value="">Select Intern</option>
          {interns.map((intern) => (
            <option key={intern.id} value={intern.id}>
              {intern.name}
            </option>
          ))}
        </select>

        <label className={adminattenstyle.label}>Status</label>
        <select
          className={adminattenstyle.select}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>

        <label className={adminattenstyle.label}>Date</label>
        <input
          type="date"
          className={adminattenstyle.select}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button className={adminattenstyle.markButton} onClick={markAttendance}>
          Mark Attendance
        </button>
       </div>

        {/* ===== Download Filters ===== */}
        <div className={adminattenstyle.downloadfilt}>
        <h2 className={adminattenstyle.headerdownload}>Download Attendance</h2>
        <label className={adminattenstyle.label}>Intern Name</label>
        <select
          className={adminattenstyle.select}
          value={downloadIntern}
          onChange={(e) => setDownloadIntern(e.target.value)}
        >
          <option value="">All Interns</option>
          {interns.map((intern) => (
            <option key={intern.id} value={intern.id}>
              {intern.name}
            </option>
          ))}
        </select>

        <label className={adminattenstyle.label}>Date</label>
        <input
          type="date"
          className={adminattenstyle.select}
          value={downloadDate}
          onChange={(e) => setDownloadDate(e.target.value)}
        />

        <button className={adminattenstyle.downloadButton} onClick={downloadAttendance}>
          Download Attendance
        </button>
        </div>

        {/* ===== Attendance History ===== */}
        <div className={adminattenstyle.history}>
        <h2 className={adminattenstyle.tableheader}>Attendance History</h2>
        <table className={adminattenstyle.attentable}>
          <thead>
            <tr>
              <th>SI.NO</th>
              <th>Intern</th>
              <th>Intern Email</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Marked By</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {attendanceList.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.intern_name}</td>
                <td>{a.intern_email}</td>
                <td>{a.date}</td>
                <td>{a.marked_time}</td>
                <td className={a.status === "Present" ? adminattenstyle.present : adminattenstyle.absent}>
                  {a.status}
                </td>
                <td>{a.user_email}</td>
                <td>
                  <button onClick={() => deleteAttendance(a.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
};

export default AttendanceManagement;
