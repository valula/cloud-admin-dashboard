import type { Resource } from "../resource";

type ResourceTableProps = {
  resources: Resource[];
  isLoading?: boolean;
};

export function ResourceTable({
  resources,
  isLoading = false,
}: ResourceTableProps) {
  if (isLoading) {
    return <div className="table-state">Loading resources...</div>;
  }

  if (resources.length === 0) {
    return <div className="table-state">No resources found.</div>;
  }

  return (
    <table className="resource-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Type</th>
          <th>Region</th>
          <th>Status</th>
          <th>Created</th>
        </tr>
      </thead>

      <tbody>
        {resources.map((resource) => (
          <tr key={resource.id}>
            <td>{resource.name}</td>
            <td>{resource.type}</td>
            <td>{resource.region}</td>
            <td>{resource.status}</td>
            <td>{resource.createdAt}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}