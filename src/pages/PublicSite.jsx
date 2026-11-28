import Navbar from "../components/Navbar";
import Home from "../components/Home";
import About from "../components/About";
import Capacity from "../components/Capacity";
import Program from "../components/Program";
import Documentation from "../components/Documentation";
import Comment from "../components/Comment";
import Contact from "../components/Contact";
import Copyrigth from "../components/Copyrigth";

export default function PublicSite() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Capacity />
        <Program />
        <Documentation />
        <Comment />
        <Contact />
      </main>
      <Copyrigth />
    </>
  );
}
