import { useEffect, useState } from 'react'
import { Box, Typography, Grid, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { HealthRecord, Recommendation } from '@domain/entities/HealthRecord'
import { GetHealthRecordsUseCase } from '@application/useCases/GetHealthRecordsUseCase'
import { GetRecommendationsUseCase } from '@application/useCases/GetRecommendationsUseCase'
import { HealthRecordRepositoryImpl } from '@infrastructure/repositories/HealthRecordRepositoryImpl'
import HealthRecordCard from '../../components/HealthRecordCard/HealthRecordCard'
import RecommendationCard from '../../components/RecommendationCard/RecommendationCard'
import LineChart from '../../components/Chart/LineChart'
import RadialChart from '../../components/Chart/RadialChart'
import BarChart from '../../components/Chart/BarChart'

const HomePage: React.FC = () => {
  const { t } = useTranslation()
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([])
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const repository = new HealthRecordRepositoryImpl()
    const getHealthRecordsUseCase = new GetHealthRecordsUseCase(repository)
    const getRecommendationsUseCase = new GetRecommendationsUseCase(repository)

    const loadData = async () => {
      try {
        const [records, recs] = await Promise.all([
          getHealthRecordsUseCase.execute(),
          getRecommendationsUseCase.execute(),
        ])
        setHealthRecords(records)
        setRecommendations(recs)
      } catch (error) {
        console.error('Error loading data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return <Typography>{t('common.loading')}</Typography>
  }

  // Mock chart data with translations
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
      {/* Recommendations Section */}
      <Box sx={{ mb: 6 }}>
        <Grid container spacing={2}>
          {recommendations.map((rec) => (
            <Grid item xs={12} sm={4} key={rec.id}>
              <RecommendationCard recommendation={rec} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Charts Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <LineChart
            data={bodyRecordData}
            title={t('home.bodyRecord')}
            subtitle={t('home.bodyRecordSubtitle')}
            height={300}
            variant="dark"
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <RadialChart
            data={exerciseData}
            title={t('home.myExercise')}
            subtitle={t('home.myExerciseSubtitle')}
            height={300}
          />
        </Grid>
      </Grid>

      <Box sx={{ mb: 4 }}>
        <BarChart
          data={mealData}
          title={t('home.myDiary')}
          subtitle={t('home.myDiarySubtitle')}
          height={300}
          color="#FFCC21"
        />
      </Box>

      {/* Health Records Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h2" sx={{ mb: 2 }}>
          {t('home.bodyRecord')}
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          {t('home.bodyRecordSubtitle')}
        </Typography>
        <Grid container spacing={2}>
          {healthRecords.map((record) => (
            <Grid item xs={6} sm={4} md={3} key={record.id}>
              <HealthRecordCard record={record} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Load More Button */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <Button
          variant="contained"
          sx={{
            backgroundColor: 'primary.light',
            color: 'white',
            '&:hover': {
              backgroundColor: 'primary.main',
            },
          }}
        >
          {t('home.viewMoreRecords')}
        </Button>
      </Box>
    </Box>
  )
}

export default HomePage

