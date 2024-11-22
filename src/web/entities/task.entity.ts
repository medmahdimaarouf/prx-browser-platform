export class Task {
  id: string;
  path: string;
  title: string;
  description: string;
  version: string;
  dataSetName: string;
  image: string;
  className: string;

  constructor(other?: Partial<Task>) {
    this.id = other?.id || Date.now().toString();
    this.path = other?.path || '';
    this.title = other?.title || '';
    this.description = other?.description || '';
    this.version = other?.version || '';
    this.dataSetName = other?.dataSetName || '';
    this.image = other?.image || '';
    this.className = other?.className || '';
  }
}
