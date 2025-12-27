import { useMemo } from "react";
import useSWR from "swr";
import type { Team } from "../types";
import { API_URL, fetcher } from "../utils";

type AddTeamInput = {
  name: string;
  league: string;
  country: string;
};

export function useTeamsData() {
  const swr = useSWR<Team[]>(`${API_URL}/teams`, fetcher);

  const countries = useMemo(
    () =>
      Array.from(new Set((swr.data ?? []).map((team) => team.country))).sort(),
    [swr.data]
  );

  const leagues = useMemo(
    () =>
      Array.from(new Set((swr.data ?? []).map((team) => team.league))).sort(),
    [swr.data]
  );

  const addTeam = async (input: AddTeamInput) => {
    await fetch(`${API_URL}/teams`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    swr.mutate();
  };

  return {
    ...swr,
    countries,
    leagues,
    addTeam,
  };
}
