import { useParams } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { players } from "./Player";

const PlayerDetails = () => {
  const plrId = useParams();
  const plrData = players.find((e) => e.id == plrId.playerId);
  console.log(plrData);
  return (
    <>
      <Header />
      <main className="container-fluid mt-4">
        <div>
          {plrData && (
            <>
              <h1>{plrData.name}</h1>
              <div>
                <p>
                  <strong>Name:</strong> {plrData.name}
                </p>
                <p>
                  <strong>Position:</strong> {plrData.position}
                </p>
                <p>
                  <strong>Team:</strong>
                  {plrData.team}
                </p>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PlayerDetails;
