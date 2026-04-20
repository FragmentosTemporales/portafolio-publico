import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./views/home";
import Profile from "./views/profile";
import MyNetwork from "./views/mynetwork";
import Jobs from "./views/jobs";
import Messaging from "./views/messaging";
import Notifications from "./views/notifications";


function App() {
  return (
    <HashRouter>
      <Routes>

        <Route>
          <Route path="/" element={<Home />} />
          <Route path="/in/fragmentostemporales/" element={<Profile />} />
          <Route path="/mynetwork/" element={<MyNetwork />} />
          <Route path="/jobs/" element={<Jobs />} />
          <Route path="/messaging/" element={<Messaging />} />
          <Route path="/notifications/" element={<Notifications />} />
        </Route>

      </Routes>
  </HashRouter>
  );
}

export default App;