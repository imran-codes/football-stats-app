import React, { useMemo } from "react";
import { useTeamsData } from "../hooks/useTeamsData";

const Home: React.FC = () => {
  const { data: teams } = useTeamsData();

  // Derive unique countries and leagues from teams data
  const { countries, leagues } = useMemo(() => {
    const countriesSet = new Set<string>();
    const leaguesSet = new Set<string>();
    (teams ?? []).forEach((team) => {
      countriesSet.add(team.country);
      leaguesSet.add(team.league);
    });
    return {
      countries: Array.from(countriesSet).sort(),
      leagues: Array.from(leaguesSet).sort(),
    };
  }, [teams]);

  const matches = useMemo(() => {
    // Placeholder for matches data derivation
    return [];
  }, []);
  return (
    <section className="panel home-panel">
      <h2>Welcome back</h2>
      <p>
        Track your squads and capture match performance data from a single,
        lightweight workspace.
      </p>
      <div className="stats-grid">
        <div className="stat-card">
          <p>Teams tracked</p>
          <strong>{teams?.length ?? 0}</strong>
        </div>
        <div className="stat-card">
          <p>Leagues covered</p>
          <strong>{leagues.length}</strong>
        </div>
        <div className="stat-card">
          <p>Countries scouted</p>
          <strong>{countries.length}</strong>
        </div>
        <div className="stat-card">
          <p>Matches scheduled</p>
          <strong>{matches?.length ?? 0}</strong>
        </div>
      </div>
    </section>
  );
};

export default Home;
