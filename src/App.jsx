import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./Components/Header";
import { OverviewPage } from "./Pages/Overview";
import { TicketsPage } from "./Pages/Tickets";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-100">
        <Sidebar />

        <div className="flex w-full flex-col">
          <Header />

          <main className="flex-1 space-y-6 p-6 lg:p-10">
            <Routes>
              <Route path="/" element={<OverviewPage />} />
              <Route path="/tickets" element={<TicketsPage />} />
              <Route
                path="*"
                element={
                  <div className="text-center text-slate-600">
                    <h2 className="text-2xl font-semibold mb-2">404 – Page Not Found</h2>
                    <p>The page you’re looking for doesn’t exist.</p>
                  </div>
                }
              />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
