import { HealthRecordRepository } from '@domain/repositories/HealthRecordRepository'
import { HealthRecord } from '@domain/entities/HealthRecord'

export class GetHealthRecordsUseCase {
  constructor(private repository: HealthRecordRepository) {}

  async execute(): Promise<HealthRecord[]> {
    return this.repository.getHealthRecords()
  }
}

