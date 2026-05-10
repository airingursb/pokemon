import { Header } from './components/shell/Header';
import { Sidebar } from './components/shell/Sidebar';
import { DetailsPanel } from './components/shell/DetailsPanel';
import { BottomStrip } from './components/shell/BottomStrip';
import { HeroStage } from './components/stage/HeroStage';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 grid grid-cols-[220px_1fr_300px] gap-4 p-4">
        <Sidebar />
        <HeroStage />
        <DetailsPanel />
      </main>
      <BottomStrip />
    </div>
  );
}
