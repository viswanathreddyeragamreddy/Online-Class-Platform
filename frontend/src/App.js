import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Courses from "./pages/User/Courses";
import MyEnrollments from "./pages/User/MyEnrollments";
import MyFavourites from "./pages/User/MyFavourites";
import AdminCourses from "./pages/Admin/AdminCourses";
import AdminCourseForm from "./pages/Admin/AdminCourseForm";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/courses" element={<Courses />} />

          <Route path="/enrollments" element={
            <ProtectedRoute role="student">
              <MyEnrollments />
            </ProtectedRoute>
          } />

          <Route path="/favourites" element={
            <ProtectedRoute role="student">
              <MyFavourites />
            </ProtectedRoute>
          } />

          <Route path="/admin/courses" element={
            <ProtectedRoute role="admin">
              <AdminCourses />
            </ProtectedRoute>
          } />

          <Route path="/admin/courses/new" element={
            <ProtectedRoute role="admin">
              <AdminCourseForm />
            </ProtectedRoute>
          } />

          <Route path="/admin/courses/:id" element={
            <ProtectedRoute role="admin">
              <AdminCourseForm />
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
