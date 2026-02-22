import { PageContainer } from "../shared/ui/PageContainer";
import { PageHeader } from "../shared/ui/PageHeader";

export function HomePage() {
  return (
    <PageContainer>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your cloud environment"
      />
      <div>
        {/* future dashboard widgets */}
      </div>
    </PageContainer>
  );
}