export interface DadosClima {

  cidade?: string;

  erro?: string;

  current_weather: {

    temperature: number;

    windspeed: number;

    weathercode: number;

    time: string;
  };
}