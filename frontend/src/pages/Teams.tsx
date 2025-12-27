import React, { useState } from "react";
import { useTeamsData } from "../hooks/useTeamsData";
import AddNewTeam from "../components/teams/AddNewTeam";
import { useMemo } from "react";
import TeamsFilter from "../components/teams/TeamsFilter";
import { formatErrorMessage } from "../utils";

const Teams: React.FC = () => {
  const {
    data: teams,
    error,
    isLoading,
    countries,
    leagues,
    addTeam,
  } = useTeamsData();

  const [form, setForm] = useState({
    name: "",
    league: "",
    country: "",
  });

  const [filters, setFilters] = useState({
    country: "",
    league: "",
  });
  console.log({ filters, setFilters });

  const filteredTeams = useMemo(
    () =>
      teams?.filter((team) => {
        const matchesCountry = filters.country
          ? team.country === filters.country
          : true;
        const matchesLeague = filters.league
          ? team.league === filters.league
          : true;
        return matchesCountry && matchesLeague;
      }) ?? [],
    [teams, filters]
  );

  console.log({ filteredTeams });

  const handleAddTeam = async () => {
    if (!form.name || !form.league || !form.country) {
      return;
    }
    await addTeam(form);
    setForm({ name: "", league: "", country: "" });
  };

  console.log({ teams, error, isLoading, countries, leagues });
  return (
    <>
      <AddNewTeam form={form} setForm={setForm} handleAddTeam={handleAddTeam} />
      <section className="panel">
        <TeamsFilter
          countries={countries}
          leagues={leagues}
          filterCountry={filters.country}
          filterLeague={filters.league}
          setFilterCountry={(value: string) =>
            setFilters((prev) => ({ ...prev, country: value }))
          }
          setFilterLeague={(value: string) =>
            setFilters((prev) => ({ ...prev, league: value }))
          }
        />
        {error && (
          <p className="feedback error">
            Failed to load teams: {formatErrorMessage(error)}
          </p>
        )}
        {isLoading && <p className="feedback">Loading teams...</p>}
        {!isLoading && !error && (
          <ul className="team-list">
            {filteredTeams.map((team) => (
              <li key={team.id}>
                <strong>{team.name}</strong>
                <span>
                  {team.league} — {team.country}
                </span>
              </li>
            ))}
            {filteredTeams.length === 0 && (
              <li className="empty">No teams match the current filters.</li>
            )}
          </ul>
        )}
      </section>
    </>
  );
};

export default Teams;
