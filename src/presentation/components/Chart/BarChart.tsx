import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Box, Typography } from '@mui/material'

interface ChartData {
  name: string
  value: number
}

interface BarChartProps {
  data: ChartData[]
  title: string
  subtitle?: string
  height?: number
  color?: string
}

const BarChart: React.FC<BarChartProps> = ({ data, title, subtitle, height = 200, color = '#8FE9D0' }) => {
  return (
    <Box
      sx={{
        backgroundColor: 'background.paper',
        padding: '24px',
        borderRadius: '8px',
        mb: 3,
      }}
    >
      <Typography variant="h2" sx={{ mb: 1 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
          {subtitle}
        </Typography>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <RechartsBarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#777777" opacity={0.3} />
          <XAxis dataKey="name" stroke="#777777" style={{ fontSize: '12px' }} />
          <YAxis stroke="#777777" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#414141',
              border: 'none',
              borderRadius: '4px',
              color: 'white',
            }}
          />
          <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} />
        </RechartsBarChart>
      </ResponsiveContainer>
    </Box>
  )
}

export default BarChart

