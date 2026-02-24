import { HealthRecordRepository } from '@domain/repositories/HealthRecordRepository'
import { Column } from '@domain/entities/HealthRecord'

export class GetColumnsUseCase {
  constructor(private repository: HealthRecordRepository) {}

  async execute(): Promise<Column[]> {
    return this.repository.getColumns()
  }
}

