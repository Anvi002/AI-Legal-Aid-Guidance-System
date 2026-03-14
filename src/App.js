import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Details from "./pages/Details";
import LegalQuery from "./pages/LegalQuery";

function App() {
  return (
    <Router>

      <Routes>

        {/* Home page with login popup */}
        <Route path="/" element={<Home />} />

        {/* Details form page */}
        <Route path="/details" element={<Details />} />

        {/* Legal query result page */}
        <Route path="/query" element={<LegalQuery />} />

      </Routes>

    </Router>
  );
}

export default App;