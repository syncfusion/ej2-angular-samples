export interface SensorRecord {
    SensorID: string;
    Location: string;
    Temperature: number;
    Pressure: number;
    Humidity: number;
    Voltage: number;
    Current: number;
    SignalStrength: number;
}

const locations: string[] = [
    'Seattle Hub',
    'Austin Node',
    'Berlin Relay',
    'Toronto Gate',
    'London Node',
    'Bengaluru Hub',
    'Sydney Link',
    'Chicago Relay',
    'Paris Gateway',
    'Mumbai Unit',
    'Denver Station',
    'Singapore Core',
    'São Paulo Node',
    'Tokyo Mesh',
    'Phoenix Grid',
    'New York Hub',
    'Melbourne Link',
    'Madrid Relay',
    'Dallas Node',
    'Osaka Core',
    'Dublin Point',
    'Cape Town Link',
    'Vancouver Node',
    'Dubai Beacon',
    'Helsinki Relay',
    'Kuala Lumpur Core',
    'Mexico City Hub',
    'Zurich Station',
    'Auckland Mesh',
    'Riyadh Gateway',
    'Rome Pulse',
    'Lisbon Grid',
    'Busan Link',
    'Santiago Node',
    'Bogotá Beacon',
    'Manchester Relay',
    'Jakarta Core',
    'Brisbane Hub',
    'Warsaw Station',
    'Oslo Link',
    'Chennai Node',
    'Lyon Grid',
    'Pretoria Beacon',
    'Glasgow Relay',
    'Hanoi Core',
    'Perth Hub',
    'Brussels Link',
    'Budapest Node',
    'Doha Gateway'
];

export const sensorData: SensorRecord[] = Array.from({ length: 300 }, (_, index) => {
    const sensorNumber: number = 1001 + index;
    const locationIndex: number = (index * 17 + (index % 11) * 7 + Math.floor(index / 4)) % locations.length;
    const location: string = locations[locationIndex];
    const baseTemperature: number = 16 + ((index * 7) % 18);
    const temperature: number = parseFloat((baseTemperature + (index % 5) * 0.3).toFixed(1));
    const pressure: number = parseFloat((99.5 + ((index * 13) % 30) / 10).toFixed(1));
    const humidity: number = 35 + (index % 31);
    const voltage: number = parseFloat((3.24 + ((index * 9) % 16) / 100).toFixed(2));
    const current: number = parseFloat((0.8 + ((index * 5) % 25) / 100).toFixed(2));
    const signalStrength: number = 72 + (index % 20);

    return {
        SensorID: `SEN-${sensorNumber}`,
        Location: location,
        Temperature: temperature,
        Pressure: pressure,
        Humidity: humidity,
        Voltage: voltage,
        Current: current,
        SignalStrength: signalStrength
    };
});
