import { Outlet } from "react-router-dom";
import Header from "./components/Headermod";
import Footer from "./components/footer";
import { Button } from "react-bootstrap";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow container px-3 md:px-4 mt-4">
        <Outlet />
      
      </main>

      <Footer />
    </div>
  );
}

export default App;
