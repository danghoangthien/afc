import { useEffect, useState } from 'react'
import { Box, Typography, Grid, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { Column, Recommendation } from '@domain/entities/HealthRecord'
import { GetColumnsUseCase } from '@application/useCases/GetColumnsUseCase'
import { GetRecommendationsUseCase } from '@application/useCases/GetRecommendationsUseCase'
import { HealthRecordRepositoryImpl } from '@infrastructure/repositories/HealthRecordRepositoryImpl'
import ColumnCard from '../../components/ColumnCard/ColumnCard'
import RecommendationCategoryCard from '../../components/RecommendationCategoryCard/RecommendationCategoryCard'

const ColumnPage: React.FC = () => {
  const { t } = useTranslation()
  const [columns, setColumns] = useState<Column[]>([])
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const repository = new HealthRecordRepositoryImpl()
    const getColumnsUseCase = new GetColumnsUseCase(repository)
    const getRecommendationsUseCase = new GetRecommendationsUseCase(repository)

    const loadData = async () => {
      try {
        const [columnData, recommendationData] = await Promise.all([
          getColumnsUseCase.execute(),
          getRecommendationsUseCase.execute(),
        ])
        setColumns(columnData)
        setRecommendations(recommendationData)
      } catch (error) {
        console.error('Error loading columns:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return <Typography>{t('common.loading')}</Typography>
  }

  return (
    <Box>
      {/* Recommendation categories at top - matching column section layout */}
      <Box sx={{ mb: 6 }}>
        <Grid container spacing={2}>
          {recommendations.map((rec) => (
            <Grid item xs={12} sm={6} md={4} key={rec.id}>
              <RecommendationCategoryCard recommendation={rec} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Column Section - matching layout structure */}
      <Box>
        <Typography variant="h1" sx={{ mb: 2 }}>
          {t('column.title')}
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          {t('column.subtitle')}
        </Typography>

        <Grid container spacing={2}>
          {columns.map((column) => (
            <Grid item xs={12} sm={6} md={4} key={column.id}>
              <ColumnCard column={column} />
            </Grid>
          ))}
        </Grid>
      </Box>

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
          {t('column.viewMoreColumns')}
        </Button>
      </Box>
    </Box>
  )
}

export default ColumnPage

