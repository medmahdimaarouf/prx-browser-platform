import { TaskTemplate } from "@proxtractor/core";
import { ClassDependencyContainer } from "@proxtractor/core/dist/injector/instance-wrapper";

export class TaskPayload {
  id: string;
  className: string;
  title: string;
  description: string;
  version: string;
  image: string;
  bucketName?: string | undefined;
  dataSetName?: string | undefined;
  path: string;

  constructor(container:ClassDependencyContainer,template:TaskTemplate){
    this.id = container.id;
    this.className = container.metatype.name;
    this.title = template.metadata.get('title')!.trim();
    this.description = template.metadata.get('description')!.trim();
    this.version = template.metadata.get('version')!;
    this.image = template.metadata.get('image')!;
    this.bucketName = template.bucket;
    this.dataSetName = template.dataset;
  }
}
