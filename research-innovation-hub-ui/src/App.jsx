import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./Pages/Dashboard";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import ProtectedRoute from "./Pages/ProtectedRoute";

import Project from "./Pages/Project";
import CreateProject from "./Pages/CreateProject";
import EditProject from "./Pages/EditProject";
import Members from "./Pages/Members";
import Requests from "./Pages/Requests";
import Feedbacks from "./Pages/Feedbacks";
import CreateFeedback from "./Pages/CreateFeedback";
import Updates from "./Pages/Updates";
import CreateUpdate from "./Pages/CreateUpdate";
import Documents from "./Pages/Documents";
import CreateDocument from "./Pages/CreateDocument";
import Chat from "./Pages/Chat";
import ProjectDetails from "./Pages/ProjectDetails";
import ForgotPassword from "./Pages/ForgotPassword";
import VerifyOtp from "./Pages/VerifyOtp";
import ResetPassword from "./Pages/ResetPassword";
import Profile from "./Pages/Profile";
import EditProfile from "./Pages/EditProfile";
import ProfileSummary from "./Pages/ProfileSummary";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/project" element={<Project />} />
        <Route path="/create-project" element={<CreateProject />} />
        <Route
  path="/edit-project/:id"
  element={<EditProject />}
/>
<Route
  path="/members"
  element={<Members />}
/>
<Route
  path="/requests"
  element={<Requests />}
/>
<Route
  path="/create-feedback"
  element={<CreateFeedback />}
/>

<Route
  path="/feedbacks"
  element={<Feedbacks />}
/>
<Route
  path="/create-update"
  element={<CreateUpdate />}
/>

<Route
  path="/updates"
  element={<Updates />}
/>
<Route
  path="/create-document"
  element={<CreateDocument />}
/>

<Route
  path="/documents"
  element={<Documents />}
/>
<Route
  path="/chat"
  element={<Chat />}
/>
<Route
  path="/project-details/:id"
  element={<ProjectDetails />}
/>
<Route
  path="/"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/login"
  element={<Login />}
/>
<Route
  path="/register"
  element={<Register />}
/>
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>
<Route
  path="/verify-otp"
  element={<VerifyOtp />}
/>

<Route
  path="/reset-password"
  element={<ResetPassword />}
/>
<Route
  path="/profile"
  element={<Profile />}
/>
<Route
  path="/edit-profile"
  element={<EditProfile />}
/>
<Route
  path="/profile-summary"
  element={<ProfileSummary />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;