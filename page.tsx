import { Hero } from '@/components/sections/Hero';
import { FeaturedGame } from '@/components/sections/FeaturedGame';
import { UpcomingGames } from '@/components/sections/UpcomingGames';
import { LeagueSpotlight } from '@/components/sections/LeagueSpotlight';
import { Standings } from '@/components/sections/Standings';
import { TopPlayers } from '@/components/sections/TopPlayers';
import { News } from '@/components/sections/News';
import { Stats } from '@/components/sections/Stats';
import { BrowseLeagues } from '@/components/sections/BrowseLeagues';
import { Sponsors } from '@/components/sections/Sponsors';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedGame />
      <UpcomingGames />
      <LeagueSpotlight />
      <Standings />
      <TopPlayers sportId="basketball" />
      <News />
      <Stats />
      <BrowseLeagues />
      <Sponsors />
      <Footer />
    </main>
  );
}
