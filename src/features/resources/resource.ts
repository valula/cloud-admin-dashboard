export type ResourceStatus = "pending" | "active" | "failed";

export type Resource = {
  id: string;
  name: string;
  type: string;
  region: string;
  status: ResourceStatus;
  createdAt: string;
};