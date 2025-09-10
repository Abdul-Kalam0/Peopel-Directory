import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle";

import Footer from "./components/Footer";
import Header from "./components/Header";
import { Link } from "react-router";

export default function App() {
  return (
    <>
      <Header />
      <main className="container my-4">
        <section>
          <div>
            <img
              src="https://placehold.co/400x300?text=Players Smiling"
              alt=""
            />
          </div>
        </section>

        <section className="my-4">
          <h2>Our Players</h2>
          <p>
            Meet our talented team of players who work work hard to achieve
            success on the field.
          </p>
          <Link to="/players" className="btn btn-primary">
            View Players
          </Link>
        </section>

        <section className="my-4">
          <h2>Team Performance</h2>
          <p>
            Explore our team performance statistics to gain insights into our
            success on the field.
          </p>
          <Link to="/report" className="btn btn-primary">
            View performance
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
