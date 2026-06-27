import { NavSectionBlock } from "./components/NavSectionBlock";
import { SidebarProfile } from "./components/SidebarProfile";
import { SidebarConfigProvider, useSidebarConfig } from "./SidebarConfigContext";
import { SafecheckLogo } from "@/modules/safecheck/components/SafecheckLogo";
import { useSidebar } from "@/modules/dashboard-shell/SidebarProvider";
import { cn } from "@/shared/lib/cn";

function MainSidebarNav() {
  const config = useSidebarConfig();

  return (
    <div className="space-y-5">
      {config.sections.map((section) => (
        <NavSectionBlock key={section.id} section={section} />
      ))}
    </div>
  );
}

export function MainSidebar() {
  const { isOpen } = useSidebar();

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex w-[var(--sidebar-width)] flex-col bg-sidebar-bg transition-all duration-300 ease-in-out",
        "lg:sticky lg:top-0 lg:z-40 lg:h-screen lg:self-start",
        isOpen
          ? "translate-x-0 shadow-[var(--shadow)]"
          : "-translate-x-full lg:w-0 lg:translate-x-0 lg:overflow-hidden lg:shadow-none",
      )}
    >
      <SidebarConfigProvider>
        <div className="flex h-full w-[var(--sidebar-width)] shrink-0 flex-col overflow-y-auto px-4 py-6">
          <SafecheckLogo size="lg" variant="onDark" className="mb-2 justify-center" />
          <SidebarProfile />
          <MainSidebarNav />
        </div>
      </SidebarConfigProvider>
    </aside>
  );
}
