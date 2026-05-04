// src/App.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/* Components */
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

/* Public Pages */
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";

/* Candidate Pages */
import CandidateDashboard from "./pages/CandidateDashboard";
import CandidateProfile from "./pages/CandidateProfile";
import MyApplications from "./pages/MyApplications";
import CandidateInterviews from "./pages/CandidateInterviews";
import BookmarkedJobs from "./pages/BookmarkedJobs";

/* Recruiter Pages */
import Dashboard from "./pages/Dashboard";
import RecruiterProfile from "./pages/RecruiterProfile";
import PostJob from "./pages/PostJob";
import MyJobs from "./pages/MyJobs";
import ManageApplicants from "./pages/ManageApplicants";
import InterviewPage from "./pages/InterviewPage";
import SubscriptionPage from "./pages/SubscriptionPage";
import Analytics from "./pages/Analytics";
import ShortlistedCandidates from "./pages/ShortlistedCandidates";

/* Admin Pages */
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminJobs from "./pages/AdminJobs";
import AdminSubscriptions from "./pages/AdminSubscriptions";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminReports from "./pages/AdminReports";
import AdminSecurity from "./pages/AdminSecurity";

function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2500} />
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/job/:id" element={<JobDetails />} />

        {/* Candidate Routes */}
        <Route
          path="/candidate-dashboard"
          element={
            <ProtectedRoute allowedRoles={["CANDIDATE"]}>
              <CandidateDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/candidate-profile"
          element={
            <ProtectedRoute allowedRoles={["CANDIDATE"]}>
              <CandidateProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/applied-jobs"
          element={
            <ProtectedRoute allowedRoles={["CANDIDATE"]}>
              <MyApplications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/candidate-interviews"
          element={
            <ProtectedRoute allowedRoles={["CANDIDATE"]}>
              <CandidateInterviews />
            </ProtectedRoute>
          }
        />

        <Route
          path="/bookmarks"
          element={
            <ProtectedRoute allowedRoles={["CANDIDATE"]}>
              <BookmarkedJobs />
            </ProtectedRoute>
          }
        />

        {/* Recruiter Routes */}
        <Route
          path="/recruiter-dashboard"
          element={
            <ProtectedRoute allowedRoles={["RECRUITER"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/recruiter-profile"
          element={
            <ProtectedRoute allowedRoles={["RECRUITER"]}>
              <RecruiterProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/post-job"
          element={
            <ProtectedRoute allowedRoles={["RECRUITER"]}>
              <PostJob />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-jobs"
          element={
            <ProtectedRoute allowedRoles={["RECRUITER"]}>
              <MyJobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manage-applicants/:jobId"
          element={
            <ProtectedRoute allowedRoles={["RECRUITER"]}>
              <ManageApplicants />
            </ProtectedRoute>
          }
        />

        <Route
          path="/shortlisted-candidates"
          element={
            <ProtectedRoute allowedRoles={["RECRUITER"]}>
              <ShortlistedCandidates />
            </ProtectedRoute>
          }
        />

        <Route
          path="/interviews"
          element={
            <ProtectedRoute allowedRoles={["RECRUITER"]}>
              <InterviewPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/subscriptions"
          element={
            <ProtectedRoute allowedRoles={["RECRUITER"]}>
              <SubscriptionPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute allowedRoles={["RECRUITER"]}>
              <Analytics />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/admin/users" element={<ProtectedRoute allowedRoles={["ADMIN"]}><AdminUsers /></ProtectedRoute>} />
        <Route path="/admin/jobs" element={<ProtectedRoute allowedRoles={["ADMIN"]}><AdminJobs /></ProtectedRoute>} />
        <Route path="/admin/subscriptions" element={<ProtectedRoute allowedRoles={["ADMIN"]}><AdminSubscriptions /></ProtectedRoute>} />
        <Route path="/admin/analytics" element={<ProtectedRoute allowedRoles={["ADMIN"]}><AdminAnalytics /></ProtectedRoute>} />
        <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={["ADMIN"]}><AdminReports /></ProtectedRoute>} />
        <Route path="/admin/security" element={<ProtectedRoute allowedRoles={["ADMIN"]}><AdminSecurity /></ProtectedRoute>} />

        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;