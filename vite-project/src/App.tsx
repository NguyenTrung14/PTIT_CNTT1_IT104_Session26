import { Route, Routes } from "react-router-dom";
import ProductDetail from "./components/ProductDetail";
import Student from "./components/Student";
import Student_ex3 from "./components/Student_ex3";
import PrivateRouter from "./components/PrivateRouter";
import Login from "./components/Login";
import Account from "./components/Account";
import Teams from "./components/Teams";
import TeamsIndex from "./components/TeamsIndex";
import Team from "./components/Team";
import LazyLoadComp from "./components/LazyLoadComp";
import Contact from "./components/Contact";
import About from "./components/About";
import Post from "./components/Post";

function App() {
  return (
    <>
      <Routes>
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/student/:name" element={<Student />} />
        <Route path="/student" element={<Student_ex3 />} />

        <Route path="/privaterouter" element={<PrivateRouter />} />
        <Route path="/login" element={<Login />} />
        <Route path="/account" element={<Account />} />

        <Route path="/teams" element={<Teams />}>
          <Route index element={<TeamsIndex />} />
          <Route path=":teamId" element={<Team />} />
        </Route>

        <Route path="/lazy" element={<LazyLoadComp />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/post" element={<Post />} />

      </Routes>
    </>
  );
}

export default App;
