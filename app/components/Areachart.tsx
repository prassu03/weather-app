import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';

// #region Sample data
const data = [
  {
    name: '01:00 AM',
    wind_spd: 4000,
    temp: 2400,
    rh: 2400,
    amt:2400,
  },
  {
    name: '03:00 AM',
    wind_spd: 3000,
    temp: 1398,
    rh: 2210,
    amt:2210,
  },
  {
    name: '05:00 AM',
    wind_spd: 2000,
    temp: 9800,
    rh: 2290,
    amt: 2290,
  },
  {
    name: '07:00 AM',
    wind_spd: 2780,
    temp: 3908,
    rh: 2000,
    amt: 2200,
  },
  {
    name: '09:00 AM',
    wind_spd: 1890,
    temp: 4800,
    rh: 2181,
    amt: 2181,
  },
  {
    name: '11:00 AM',
    wind_spd: 2390,
    temp: 3800,
    rh: 2500,
    amt: 2500,
  },
  {
    name: '13:00 AM',
    wind_spd: 3490,
    temp: 4300,
    rh: 2100,
    amt: 2100,
  },
];

// #endregion
const Areachart =  ({ data, isAnimationActive = true }: { data: any[]; isAnimationActive?: boolean }) => (
  <AreaChart
    style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
    // width={WeatherData.length * 60}
                  height={400}
    responsive
    data={data}
    margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
  >
    <defs>
      <linearGradient id="wind" x1="0" y1="0" x2="0" y2="1">
        <stop offset="5%" stopColor="#6d0909ff" stopOpacity={0.8} />
        <stop offset="95%" stopColor="#6d0909ff" stopOpacity={0} />
      </linearGradient>
      <linearGradient id="temp" x1="0" y1="0" x2="0" y2="1">
        <stop offset="5%" stopColor="#094721ff" stopOpacity={0.8} />
        <stop offset="95%" stopColor="#094721ff" stopOpacity={0} />
      </linearGradient>
      <linearGradient id="rh" x1="0" y1="0" x2="0" y2="1">
        <stop offset="5%" stopColor="#060431ff" stopOpacity={0.8} />
        <stop offset="95%" stopColor="#060431ff" stopOpacity={0} />
      </linearGradient>
    </defs>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="hour" />
    <YAxis width="auto" />
    <Tooltip />
    <Area
      type="monotone"
      dataKey="wind_spd"
      stroke="#6d0909ff"
      fillOpacity={1}
      fill="url(#wind_spd)"
      isAnimationActive={isAnimationActive}
    />
    <Area
      type="monotone"
      dataKey="temp"
      stroke="#094721ff"
      fillOpacity={1}
      fill="url(#temp)"
      isAnimationActive={isAnimationActive}
    />
    <Area
      type="monotone"
      dataKey="rh"
      stroke="#060431ff"
      fillOpacity={1}
      fill="url(#rh)"
      isAnimationActive={isAnimationActive}
    />
  </AreaChart>
);

export default Areachart;