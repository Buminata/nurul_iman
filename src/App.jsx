import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// Components & Pages
import Layout from "./Components/Layout";
import Index from "./Index";
import Bytes from "./Components/Bytes/Bytes";
import Music from "./Components/Musics/Music";
import Videos from "./Components/Videos/Videos";
import Haj from "./Components/Haj/Haj";
import Notifications from "./Components/Notifications/Notifications";
import HelpCenter from "./Components/HelpCenter/HelpCenter";
import Hadiths from "./Components/Hadiths/Hadiths";
import Companions from "./Components/Hadiths/Companions";
import AllahNames from "./Components/AllahNames/AllahNames";
import Tasbeeh from "./Components/Tasbeeh/Tasbeeh";
import IslamicBattles from "./Components/IslamicBattles/IslamicBattles";
import EduAlert from "./Components/EduAlert/EduAlert";
import Qibla from "./Components/ExtraComponents/Qibla";
import ErrorPage from "./Components/ExtraComponents/ErrorPage";
import IslamicQuestions from "./Components/IslamicQuestions/IslamicQuestions";
import Settings from "./Components/Settings/Settings";
import Dua from "./Components/Hadiths/Dua";
import IslamicImages from "./Components/IslamicImages/IslamicImages";
import CoreTeachings from "./Components/CoreTeachings/CoreTeachings";
import QuranCategories from "./Components/Quran/Quran";
import ReadQuran from "./Components/Quran/ReadQuran";
import Juz from "./Components/Quran/Juz";
import Sura from "./Components/Quran/Sura";
import Favorites from "./Components/Quran/Bookmarks";
import DataPanel from "./pages/DataPanel"; // Newly added Smart Data Panel

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Index />} />
          <Route path="/bytes" element={<Bytes />} />
          <Route path="/music" element={<Music />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/islamicImages" element={<IslamicImages />} />
          <Route path="/islamicQuestions" element={<IslamicQuestions />} />
          <Route path="/haj" element={<Haj />} />
          <Route path="/helpCenter" element={<HelpCenter />} />
          <Route path="/quranCategories" element={<QuranCategories />} />
          <Route path="/readQuran" element={<ReadQuran />} />
          <Route path="/juz" element={<Juz />} />
          <Route path="/sura" element={<Sura />} />
          <Route path="/bookmarks" element={<Favorites />} />
          <Route path="/companions" element={<Companions />} />
          <Route path="/hadiths" element={<Hadiths />} />
          <Route path="/dua" element={<Dua />} />
          <Route path="/coreTeachings" element={<CoreTeachings />} />
          <Route path="/allahNames" element={<AllahNames />} />
          <Route path="/tasbeeh" element={<Tasbeeh />} />
          <Route path="/islamicBattles" element={<IslamicBattles />} />
          <Route path="/qibla" element={<Qibla />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/eduAlert" element={<EduAlert />} />
          <Route path="/data-panel" element={<DataPanel />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}

function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

export default App;
