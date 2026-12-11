import Heading from "./Heading";
import ReadingProgress from "./ReadingProgress";
import BackToTop from "./BackToTop";
import FeaturedIntro from "./FeaturedIntro";
import Milestones from "./Milestones";
import ArticleSearch from "./ArticleSearch";
import { SearchProvider } from "./SearchContext";
import Introduction from "./Introduction";
import PhotoGallery from "./PhotoGallery";
import Contents from "./Contents";
import EarlyLife from "./EarlyLife";
import Career from "./Career";
import CulturalImpact from "./CulturalImpact";
import IllnessAndDeath from "./IllnessAndDeath";
import Legacy from "./Legacy";
import Filmography from "./Filmography";
import References from "./References";
import QuickFacts from "./QuickFacts";
import ExternalLinks from "./ExternalLinks";
import Footer from "./Footer";

import "./App.css";
import { ThemeProvider } from "./ThemeContext";
import ThemeToggle from "./ThemeToggle";

const contents = [
  { title: "Early life", id: "early-life" },
  {
    title: "Career",
    id: "career",
    subtitles: [{ title: "Cultural impact", id: "cultural-impact" }],
  },
  { title: "Illness and death", id: "illness-and-death" },
  { title: "Legacy", id: "legacy" },
  { title: "Filmography", id: "filmography" },
  { title: "References", id: "references" },
  { title: "External links", id: "external-links" },
];

function App() {
  return (
    <ThemeProvider>
      <SearchProvider>
        <div className="App">
          <ReadingProgress />
          <Heading name="Edd Gould" />
          <ThemeToggle />

          <div className="featured-section">
            <PhotoGallery />

            <FeaturedIntro />
          </div>

          <Milestones />

          <ArticleSearch />

          <div className="article-layout">
            <aside className="sidebar">
              <Contents contents={contents} />
            </aside>

            <main className="article-content">
              <Introduction />
              <EarlyLife />
              <Career />
              <CulturalImpact />
              <IllnessAndDeath />
              <Legacy />
              <Filmography />
              <References />
              <ExternalLinks />
            </main>

            <aside className="article-info">
              <QuickFacts />
            </aside>
          </div>
          <Footer />
          <BackToTop />
        </div>
      </SearchProvider>
    </ThemeProvider>
  );
}

export default App;
