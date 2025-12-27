export const formatDate = (value?: string | null) => {
  if (!value) return "TBD";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
};

export const formatErrorMessage = (err: unknown) => {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  return "Unknown error";
};

export const API_URL = (
  import.meta.env.REACT_VITE_API_URL ?? "localhost:8080"
).replace(/\/$/, "");

// Generic API fetcher with error handling for use with SWR
export const fetcher = async (url: string) => {
  console.log("Fetching URL:", url);
  const response = await fetch(url);
  let payload = null;
  try {
    payload = await response.json();
  } catch (err) {
    console.error("Failed to parse response", err);
  }
  if (!response.ok) {
    const errorMessage =
      (payload && typeof payload === "object" && payload.error) ||
      response.statusText ||
      "Request failed";
    throw new Error(errorMessage);
  }
  return payload;
};
