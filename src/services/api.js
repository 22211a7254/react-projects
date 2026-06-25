const BASE_URL = "http://localhost:3001/events";

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getEvents() {
  await delay(2000);

  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch events");
  }

  return response.json();
}