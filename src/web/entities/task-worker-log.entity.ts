export class WorkerLogMessage {
  index: number;
  message: string;
  constructor(other?: Partial<WorkerLogMessage>) {
    this.index = other?.index || 0;
    this.message = other?.message || '';
  }
}

export type WorkerLog = Set<WorkerLogMessage>;
