import React from "react";

type AddNewTeamProps = {
  form: {
    name: string;
    league: string;
    country: string;
  };
  setForm: React.Dispatch<
    React.SetStateAction<{
      name: string;
      league: string;
      country: string;
    }>
  >;
  handleAddTeam: () => Promise<void>;
};

const AddNewTeam: React.FC<AddNewTeamProps> = ({
  form,
  setForm,
  handleAddTeam,
}) => {
  const { name, league, country } = form;
  const setName = (value: string) =>
    setForm((prev) => ({ ...prev, name: value }));

  const setLeague = (value: string) =>
    setForm((prev) => ({ ...prev, league: value }));

  const setCountry = (value: string) =>
    setForm((prev) => ({ ...prev, country: value }));

  return (
    <section className="panel">
      <div style={{ marginBottom: 16 }}>
        <h3>Add your team</h3>
        <input
          placeholder="Country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <input
          placeholder="League"
          value={league}
          onChange={(e) => setLeague(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <input
          placeholder="Team name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={handleAddTeam} style={{ marginLeft: 8 }}>
          Add
        </button>
      </div>
    </section>
  );
};

export default AddNewTeam;
