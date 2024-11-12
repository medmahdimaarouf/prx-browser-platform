export class TaskPlayBookPayloadNode {
  args: Array<{ key: string, value: string }>;
  type: number;
  label: string;
  scope: Array<TaskPlayBookPayloadNode>;
}

export type TaskPlayBookPayload = Array<TaskPlayBookPayloadNode>;
