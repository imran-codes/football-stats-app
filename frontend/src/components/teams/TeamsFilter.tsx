import React from "react";

type TeamsFilterProps = {
  countries: string[];
  leagues: string[];
  filterCountry: string;
  filterLeague: string;
  setFilterCountry: (value: string) => void;
  setFilterLeague: (value: string) => void;
};

const TeamsFilter: React.FC<TeamsFilterProps> = ({
  countries,
  leagues,
  filterCountry,
  filterLeague,
  setFilterCountry,
  setFilterLeague,
}) => {
  return (
    <div style={{ marginBottom: 16 }}>
      <h3>Filter teams</h3>
      <select
        value={filterCountry}
        onChange={(e) => setFilterCountry(e.target.value)}
        style={{ marginRight: 8 }}
      >
        <option value="">All countries</option>
        {countries.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select
        value={filterLeague}
        onChange={(e) => setFilterLeague(e.target.value)}
      >
        <option value="">All leagues</option>
        {leagues.map((l) => (
          <option key={l} value={l}>
            {l}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TeamsFilter;
