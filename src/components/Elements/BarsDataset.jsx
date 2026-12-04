import { BarChart } from "@mui/x-charts/BarChart";

const chartSetting = {
  height: 300,
  yAxis: [
    {
      scaleType: "linear",
      position: "left",
      disableTicks: true,
      disableLine: true,
      width: 50,
      tickLabelStyle: {
        fill: "#9F9F9F",
        fontSize: 12,
      },
    },
  ],
  grid: {
    horizontal: true,
  },
};

export function valueFormatter(value) {
  return `${value}mm`;
}

export default function BarsDataset(props) {
  const { dataset } = props;

  return (
    <BarChart
      dataset={dataset.data}
      xAxis={[
        {
          scaleType: "band",
          dataKey: dataset.dataKey,
          categoryGapRatio: 0.5,
          tickLabelStyle: {
            fill: "#9F9F9F",
            fontSize: 12,
          },
        },
      ]}
      series={dataset.series}
      {...chartSetting}
    />
  );
}
