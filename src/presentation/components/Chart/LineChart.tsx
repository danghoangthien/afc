import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { Box, Typography } from '@mui/material'

interface ChartData {
  month: string
  value: number
}

interface LineChartProps {
  data: ChartData[]
  title: string
  subtitle?: string
  height?: number
  /**
   * Visual variant for the chart container.
   * - 'dark' matches the BODY RECORD design with a dark background.
   * - 'light' uses the default paper background.
   */
  variant?: 'light' | 'dark'
}

const LineChart: React.FC<LineChartProps> = ({
  data,
  title,
  subtitle,
  height = 200,
  variant = 'light',
}) => {
  const isDark = variant === 'dark'

  return (
    <Box
      sx={{
        backgroundColor: isDark ? '#2E2E2E' : 'background.paper',
        padding: '24px',
        borderRadius: '8px',
        mb: 3,
      }}
    >
      <Typography
        variant="h2"
        sx={{ mb: 1, color: isDark ? '#FFFFFF' : 'text.primary' }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          variant="body2"
          sx={{ mb: 3, color: isDark ? '#FFFFFF' : 'text.secondary' }}
        >
          {subtitle}
        </Typography>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <RechartsLineChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={isDark ? '#555555' : '#777777'}
            opacity={0.4}
          />
          <XAxis
            dataKey="month"
            stroke={isDark ? '#FFFFFF' : '#777777'}
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke={isDark ? '#FFFFFF' : '#777777'}
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#414141',
              border: 'none',
              borderRadius: '4px',
              color: 'white',
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#FFCC21"
            strokeWidth={3}
            dot={{ fill: '#FFCC21', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </Box>
  )
}

export default LineChart

