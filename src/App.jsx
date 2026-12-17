import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { MusicProvider } from "./context/MusicContext";
import { useTheme } from "./context/useAppContexts";
import Navbar from "./components/layout/Navbar";
import BottomNav from "./components/layout/BottomNav";
import GlobalPlayer from "./components/music/GlobalPlayer";
import FullScreenPlayer from "./components/music/FullScreenPlayer";

const HomePage = lazy(() => import("./pages/Home/HomePage"));
const CategoryPage = lazy(() => import("./pages/CategoryPage"));
const ModeExperiencePage = lazy(() => import("./pages/ModeExperiencePage"));
const SearchPage = lazy(() => import("./pages/Search/SearchPage"));
const FavouritesPage = lazy(() => import("./pages/Favourites/FavouritesPage"));
const SettingsPage = lazy(() => import("./pages/Settings/SettingsPage"));

function PageLoader() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6">
      <div className="h-44 animate-pulse rounded-3xl bg-white/[0.06]" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="h-64 animate-pulse rounded-3xl bg-white/[0.05]" />
        <div className="h-64 animate-pulse rounded-3xl bg-white/[0.05]" />
      </div>
    </div>
  );
}

function AppShell() {
  const { currentTheme } = useTheme();

  return (
    <div
      className="min-h-screen text-white transition-colors duration-300"
      style={{ backgroundColor: currentTheme.surface }}
    >
      <Navbar />
      <main>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path="/vehicle" element={<CategoryPage categoryId="vehicle" />} />
            <Route path="/vehicle/:modeId" element={<ModeExperiencePage categoryId="vehicle" />} />

            <Route path="/romantic" element={<CategoryPage categoryId="romantic" />} />
            <Route path="/romantic/:modeId" element={<ModeExperiencePage categoryId="romantic" />} />

            <Route path="/dj" element={<CategoryPage categoryId="dj" />} />
            <Route path="/dj/:modeId" element={<ModeExperiencePage categoryId="dj" />} />

            <Route path="/mood" element={<CategoryPage categoryId="mood" />} />
            <Route path="/mood/:modeId" element={<ModeExperiencePage categoryId="mood" />} />

            <Route path="/search" element={<SearchPage />} />
            <Route path="/favourites" element={<FavouritesPage />} />
            <Route path="/settings" element={<SettingsPage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <GlobalPlayer />
      <FullScreenPlayer />
      <BottomNav />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <MusicProvider>
          <AppShell />
        </MusicProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
