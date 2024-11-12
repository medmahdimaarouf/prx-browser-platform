import { TaskPayload } from "../payloads";

export interface TasksGroup {
  id: string;
  path: string;
  tasks: Record<string, TaskPayload>;
  children?: TasksGroups;
}

export type TasksGroups = Record<string, TasksGroup>;
