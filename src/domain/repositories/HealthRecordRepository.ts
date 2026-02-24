import { HealthRecord, Column, Recommendation } from '../entities/HealthRecord'

export interface HealthRecordRepository {
  getHealthRecords(): Promise<HealthRecord[]>
  getHealthRecordById(id: string): Promise<HealthRecord | null>
  getColumns(): Promise<Column[]>
  getRecommendations(): Promise<Recommendation[]>
}

