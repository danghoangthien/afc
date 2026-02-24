import { HealthRecordRepository } from '@domain/repositories/HealthRecordRepository'
import { Recommendation } from '@domain/entities/HealthRecord'

export class GetRecommendationsUseCase {
  constructor(private repository: HealthRecordRepository) {}

  async execute(): Promise<Recommendation[]> {
    return this.repository.getRecommendations()
  }
}

