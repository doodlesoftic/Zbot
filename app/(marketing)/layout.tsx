import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh w-full flex-col overflow-x-clip">
      <AnnouncementBar />
      <Header />
      <div className="flex-1 min-w-0">{children}</div>
      <Footer />
    </div>
  );
}
