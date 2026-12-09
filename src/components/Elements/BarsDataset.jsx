import { BarChart } from "@mui/x-charts/BarChart";
import * as React from "react";
import { ThemeContext } from "../../context/ThemeContext";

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
  const { theme } = React.useContext(ThemeContext);
  const expensesSeries = dataset.series.map((item) =>
    item.dataKey === "amountLastWeek" ? { ...item, color: theme.color } : item,
  );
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
      series={expensesSeries}
      {...chartSetting}
    />
  );
}
