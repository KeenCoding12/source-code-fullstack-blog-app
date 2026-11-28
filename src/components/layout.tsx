import Footer from "./footer";
import Header from "./header";
import { Outlet } from "react-router";

export default function Layout() {
  return (
    <div className="flex flex-col min-h-svh">
      <Header />
      <main className="pb-10 md:mb-18">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
