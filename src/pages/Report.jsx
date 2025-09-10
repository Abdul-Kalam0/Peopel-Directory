import Footer from "../components/Footer";
import Header from "../components/Header";
import { players } from "./Player";

const Report = () => {
  const mostGoal = players.reduce((acc, curr) =>
    acc.goals > curr.goals ? acc : curr
  );

  const higestAssist = players.reduce((acc, curr) =>
    acc.assists > curr.assists ? acc : curr
  );

  const higestRating = players.reduce((acc, curr) =>
    acc.overallRating > curr.overallRating ? acc : curr
  );
  console.log(higestRating);
  return (
    <>
      <Header />
      <main>
        <div class="container my-4">
          <h2 class="mb-4">Team performance Report</h2>
          <div class="card-group">
            <div class="card">
              <div class="card-body">
                {mostGoal && (
                  <>
                    <h5 class="card-title bg-light py-2">Top Scorer</h5>
                    <p class="mb-1">
                      <strong>Name:</strong>
                      {mostGoal.name}
                    </p>
                    <p>
                      <strong>Goal Scored:</strong>
                      {mostGoal.goals}
                    </p>
                  </>
                )}
              </div>
            </div>

            <div class="card">
              <div class="card-body">
                {higestAssist && (
                  <>
                    <h5 class="card-title bg-light py-2">Best Assister</h5>
                    <p class="mb-1">
                      <strong>Name:</strong> {higestAssist.name}
                    </p>
                    <p>
                      <strong>Performance Rate:</strong> {higestAssist.assists}
                    </p>
                  </>
                )}
              </div>
            </div>

            <div class="card">
              <div class="card-body">
                <h5 class="card-title bg-light py-2">Most Valued Player</h5>
                <p>
                  <strong>Name: </strong> {higestRating.name}
                </p>
                <p>
                  <strong>Overall Rating:</strong> {higestRating.overallRating}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Report;
