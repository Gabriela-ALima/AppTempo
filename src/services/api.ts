import axios from "axios";

export const api = axios.create({
  baseURL: "https://api.open-meteo.com/v1",
});

export async function buscarClimaCidade(
  cidade: string
) {

  const geoResponse =
    await axios.get(
      `https://geocoding-api.open-meteo.com/v1/search?name=${cidade}&count=1`
    );

  const local =
    geoResponse.data.results[0];

  const latitude =
    local.latitude;

  const longitude =
    local.longitude;

  const response =
    await api.get(
      `/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

  return {
    ...response.data,
    cidade:
      local.name,
  };
}