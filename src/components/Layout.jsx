import { ThemeProvider } from "../context/ThemeContext";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout({ children }) {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Navbar />
        <main className="container-pad py-6 md:py-8 xl:py-10">{children}</main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default Layout;
