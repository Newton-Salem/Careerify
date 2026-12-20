
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// Shared Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages - Lazy Loading
const Home = lazy(() => import("./pages/Home"));
const AddApplication = lazy(() => import("./pages/AddApplication"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const ApplicationPipeline = lazy(() => import("./pages/ApplicationPipeline"));
const NotFound = lazy(() => import("./pages/NotFound"));
const JobBoard = lazy(() => import("./pages/JobBoard"));
const JobDetails = lazy(() => import("./pages/JobDetails"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Profile = lazy(() => import("./pages/Profile"));

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <div className="flex-1">
        <Suspense
          fallback={
            <div className="flex min-h-[50vh] items-center justify-center">
              <p className="text-lg font-medium">Loading page...</p>
            </div>
          }
        >
          <Routes>
            {/* Public pages */}
            <Route path="/" element={<Home />} />
            <Route path="/job-board" element={<JobBoard />} />
            <Route path="/job-details/:id" element={<JobDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Pages that need login */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/application-pipeline" element={<ApplicationPipeline />} />
              <Route path="/add-application" element={<AddApplication />} />
              <Route path="/add-application/:id" element={<AddApplication />} />
              <Route path="/profile" element={<Profile />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>

      <Footer />
    </div>
  );
}

export default App;
