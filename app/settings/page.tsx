import { Header } from "@/components/layout/header";
import { PageContainer } from "@/components/layout/page-container";

export default function SettingsPage() {
  return (
    <>
      <Header title="Settings" />
      <PageContainer>
        <div className="flex h-64 items-center justify-center rounded-lg border border-dashed border-border-strong text-[13px] text-muted">
          Settings — not built yet.
        </div>
      </PageContainer>
    </>
  );
}
