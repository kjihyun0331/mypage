import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Guestbook from "./components/Guestbook";

export default function App() {
  return (
    <Router>
      <div className="p-10 max-w-lg mx-auto">
        <h1 className="text-3xl font-bold mb-5">감자 곳간</h1>
        <Link
          to="/guestbook"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          방명록
        </Link>
      </div>

      <Routes>
        <Route path="/guestbook" element={<Guestbook />} />
      </Routes>
    </Router>
  );
}
