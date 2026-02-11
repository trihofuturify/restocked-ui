import { Header } from "@/components/layout/header";
import { TabBar } from "@/components/layout/tab-bar";
import { FAB } from "@/components/layout/fab";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col h-dvh">
      <Header />
      <main className="flex-1 overflow-y-auto pb-20">
        {children}
      </main>
      <FAB />
      <TabBar />
    </div>
  );
}
