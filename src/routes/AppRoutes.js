import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";
import CourseListPage from "../pages/CourseListPage";
import CourseDetailPage from "../pages/CourseDetailPage";
import CheckoutPage from "../pages/CheckoutPage";
import MyCoursesPage from "../pages/MyCoursesPage";
import InstructorDashboard from "../pages/InstructorDashboard";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";



export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/contact" element={<ContactPage />} />

        <Route path="/courses" element={<CourseListPage />} />
        <Route path="/courses/:id" element={<CourseDetailPage />} />

        <Route path="/checkout/:courseId" element={<CheckoutPage />} />
        <Route path="/my-courses" element={<MyCoursesPage />} />

        <Route path="/instructor" element={<InstructorDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
