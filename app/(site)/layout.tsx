import Footer from "@/components/Footer";
import Header from "@/components/Header";
import StickyEnrollBar from "@/components/StickyEnrollBar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <StickyEnrollBar />
    </>
  );
}
