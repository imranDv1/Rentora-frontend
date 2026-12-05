import type { ReactNode } from "react";
import { SavedPropertiesDialog } from "@/components/property/saved-properties-dialog";
import { RentoraProvider } from "@/components/providers/rentora-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const LandingPageLayout = ({ children }: { children: ReactNode }) => {
  return (
    <RentoraProvider>
      <SiteHeader />
      <main className="flex w-full flex-1 flex-col">{children}</main>
      <SiteFooter />
      <SavedPropertiesDialog />
    </RentoraProvider>
  );
};

export default LandingPageLayout;
