import Footer from "../components/Footer";
import Header from "../components/Header";
import { useState } from "react";
import { Link } from "react-router";

export const players = [
  {
    id: 1,
    name: "Lionel Messi",
    position: "Forward",
    team: "Barcelona",
    goals: 25, // 20 original + 16 transferred from Neymar’s assists
    assists: 10, // his original assists
    overallRating: null, // not assigned here per your instruction
  },
  {
    id: 2,
    name: "Cristiano Ronaldo",
    position: "Forward",
    team: "Manchester United",
    goals: null, // not assigned
    assists: null, // not assigned
    overallRating: 9.5, // normalized rating (out of 10)
  },
  {
    id: 3,
    name: "Neymar Jr",
    position: "Forward",
    team: "Paris Saint-Germain",
    goals: null, // not assigned
    assists: 15, // transferred from Messi’s assists
    overallRating: null, // not assigned
  },
  {
    id: 4,
    name: "Kylian Mbappé",
    position: "Forward",
    team: "Paris Saint-Germain",
    goals: null,
    assists: null,
    overallRating: null,
  },
  {
    id: 5,
    name: "Robert Lewandowski",
    position: "Forward",
    team: "Bayern Munich",
    goals: null,
    assists: null,
    overallRating: null,
  },
];

const Player = () => {
  const [team, setTeam] = useState("All");

  const filteredPlayer =
    team == "All" ? players : players.filter((e) => e.team == team);

  return (
    <>
      <Header />
      <main className="container py-2">
        <div className="py-2">
          <h1>List of Players</h1>

          <label htmlFor="player">Filter by Team: </label>
          <select
            name="player"
            id="player"
            className="form-control"
            onChange={(e) => setTeam(e.target.value)}
          >
            <option value="All">All Teams</option>
            <option value="Barcelona">Barcelona</option>
            <option value="Manchester United">Manchester United</option>
            <option value="Paris Saint-Germain">Paris Saint-Germain</option>
            <option value="Bayern Munich">Bayern Munich</option>
          </select>
        </div>

        <div className="mt-4">
          {filteredPlayer.map((e) => (
            <ul className="list-group" key={e.id}>
              <li className="list-group-item">
                <h4>{e.name}</h4>
                <p>Position: {e.position}</p>
                <p>Team: {e.team}</p>
                <Link to={`/players/${e.id}`} className="btn btn-primary ">
                  View Details
                </Link>
              </li>
            </ul>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Player;
