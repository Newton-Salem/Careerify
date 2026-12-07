import { Routes, Route } from "react-router-dom";

// Shared Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import AddApplication from "./pages/AddApplication";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ApplicationPipeline from "./pages/ApplicationPipeline";
import NotFound from "./pages/NotFound";
import JobBoard from "./pages/JobBoard";
import JobDetails from "./pages/JobDetails";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

function App() {
  return (
    <div className="flex min-h-screen flex-col">

      <Navbar />

      <div className="flex-1">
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
      </div>

      <Footer />

    </div>
  );
}

export default App;