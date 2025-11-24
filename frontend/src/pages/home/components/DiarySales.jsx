import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const DiarySalesChart = ({data} ) => {
  return (
    <AreaChart
      style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      data={data}
      margin={{
        top: 20,
        right: 0,
        left: 0,
        bottom: 0,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="dia" />
      <YAxis />
      <Tooltip />
      <Area type="monotone" dataKey="total_vendido" stroke="#8885d8" fill="#8884d8" />
    </AreaChart>
  );
};

export default DiarySalesChart;
