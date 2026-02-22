import { PageContainer } from "../shared/ui/PageContainer";
import { PageHeader } from "../shared/ui/PageHeader";
import { ResourceTable } from "../features/resources/components/ResourceTable";
import { useResourcesMock } from "../features/resources/hooks/useResourcesMock";


export function ResourcesPage() {
  const { data, isLoading } = useResourcesMock();
  return (
    <PageContainer>
      <PageHeader
        title="Resources"
        subtitle="Manage cloud resources across tenants"
        actions={
          <button
            type="button"
            className="icon-button"
            title="Create resource"
          >
            +
          </button>
        }
      />
      <div>
        <ResourceTable resources={data} isLoading={isLoading} />
      </div>
    </PageContainer>
  );
}