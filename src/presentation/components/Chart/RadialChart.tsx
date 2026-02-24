import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts'
import { Box, Typography } from '@mui/material'

interface RadialChartProps {
  data: { name: string; value: number; color: string }[]
  title: string
  subtitle?: string
  height?: number
}

const RadialChart: React.FC<RadialChartProps> = ({ data, title, subtitle, height = 200 }) => {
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
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  )
}

export default RadialChart

