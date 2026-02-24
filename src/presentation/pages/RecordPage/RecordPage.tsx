import { Box, Typography, Grid } from '@mui/material'
import { useTranslation } from 'react-i18next'
import LineChart from '../../components/Chart/LineChart'
import RadialChart from '../../components/Chart/RadialChart'
import BarChart from '../../components/Chart/BarChart'
import RecordTypeCard from '../../components/RecordTypeCard/RecordTypeCard'

const RecordPage: React.FC = () => {
  const { t } = useTranslation()

  // Mock chart data for My Record page with translations
  const bodyRecordData = [
    { month: t('months.june'), value: 65 },
    { month: t('months.july'), value: 59 },
    { month: t('months.august'), value: 80 },
    { month: t('months.september'), value: 81 },
    { month: t('months.october'), value: 56 },
    { month: t('months.november'), value: 55 },
    { month: t('months.december'), value: 78 },
    { month: t('months.january'), value: 60 },
    { month: t('months.february'), value: 65 },
    { month: t('months.march'), value: 70 },
    { month: t('months.april'), value: 75 },
    { month: t('months.may'), value: 80 },
  ]

  const exerciseData = [
    { name: t('chart.fat'), value: 75, color: '#FFCC21' },
    { name: t('chart.muscle'), value: 25, color: '#8FE9D0' },
  ]

  const mealData = [
    { name: t('months.january'), value: 65 },
    { name: t('months.february'), value: 59 },
    { name: t('months.march'), value: 80 },
    { name: t('months.april'), value: 81 },
    { name: t('months.may'), value: 56 },
    { name: t('months.june'), value: 55 },
  ]

  return (
    <Box>
      <Typography variant="h1" sx={{ mb: 2 }}>
        {t('record.title')}
      </Typography>
      <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
        {t('record.subtitle')}
      </Typography>

      {/* Record type cards (BODY RECORD, MY EXERCISE, MY DIARY) */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <RecordTypeCard
            title={t('recordTypes.bodyRecord')}
            subtitle={t('recordTypes.bodyRecordSubtitle')}
            imageUrl="/images/m01.jpg"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <RecordTypeCard
            title={t('recordTypes.myExercise')}
            subtitle={t('recordTypes.myExerciseSubtitle')}
            imageUrl="/images/l01.jpg"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <RecordTypeCard
            title={t('recordTypes.myDiary')}
            subtitle={t('recordTypes.myDiarySubtitle')}
            imageUrl="/images/d01.jpg"
          />
        </Grid>
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <LineChart
            data={bodyRecordData}
            title={t('record.bodyRecord')}
            subtitle={t('record.bodyRecordSubtitle')}
            height={300}
            variant="dark"
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <RadialChart
            data={exerciseData}
            title={t('record.myExercise')}
            subtitle={t('record.myExerciseSubtitle')}
            height={300}
          />
        </Grid>
      </Grid>

      <Box sx={{ mb: 4 }}>
        <BarChart
          data={mealData}
          title={t('record.myDiary')}
          subtitle={t('record.myDiarySubtitle')}
          height={300}
          color="#FFCC21"
        />
      </Box>
    </Box>
  )
}

export default RecordPage

