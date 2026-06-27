import { MainSidebar } from "@/modules/main-sidebar";
import { Header } from "@/modules/header";
import { SidebarProvider, useSidebar } from "./SidebarProvider";

type DashboardShellProps = {
  children: React.ReactNode;
};

function DashboardShellContent({ children }: DashboardShellProps) {
  const { isOpen, close } = useSidebar();

  return (
    <div className="flex min-h-screen bg-background">
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={close}
        />
      )}

      <MainSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="min-w-0 flex-1 px-3 pb-6 pt-2 sm:px-5 sm:pb-7 md:px-6 lg:px-8 lg:pb-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <SidebarProvider>
      <DashboardShellContent>{children}</DashboardShellContent>
    </SidebarProvider>
  );
}
