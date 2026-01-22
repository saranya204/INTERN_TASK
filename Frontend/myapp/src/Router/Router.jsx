import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Signup from '../Pages/signup/Signup';
import Login from '../Pages/login/Login';
import InternManagement from '../Pages/admin/internmanagement/InternManagement';
import UserDashboard from '../Pages/user/userdashboard/UserDashboard';
import Myattendance from '../Pages/user/myattendance/Myattendance';
import AttendanceManagement from '../Pages/admin/attendancemanagement/AttendanceManagement';


const Router = () => {
  return (
    <Routes>
      {/* Default route */}
      <Route path="/" element={<Login />} />

      {/* Auth routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Admin */}


      <Route path="/admin" element={<InternManagement />} />
      <Route path="/admin/attendance" element={ <AttendanceManagement/>} />
     

      {/* User */}
      <Route path="/user" element={<UserDashboard/>} />
      <Route path="/user/attendance" element={<Myattendance/>} />


      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    
    {/* <Sidebar/> */}
    
    </Routes>
  );
};

export default Router;
