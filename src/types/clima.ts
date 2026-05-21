export interface DadosClima {

  cidade: string;

  current_weather: {

    temperature: number;

    windspeed: number;

    weathercode: number;

    time: string;
  };

  hourly: {

    relative_humidity_2m: number[];
  };

  daily: {

    time: string[];

    weathercode: number[];

    temperature_2m_max: number[];

    temperature_2m_min: number[];
  };
}