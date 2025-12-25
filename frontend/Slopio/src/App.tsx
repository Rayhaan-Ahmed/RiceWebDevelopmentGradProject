import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingView from "./views/LandingView";
import MainView from "./views/MainView";
import ProfileView from "./views/ProfileView"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingView />} />
        <Route path="/main" element={<MainView />} />
        <Route path="/profile" element={<ProfileView />} />
      </Routes>
    </Router>
  );
}

export default App;
