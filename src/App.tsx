import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Preview from './pages/Preview';
import ProofPage from './pages/ProofPage';
import Problem from './pages/rb/01-problem';
import Market from './pages/rb/02-market';
import Architecture from './pages/rb/03-architecture';
import HLD from './pages/rb/04-hld';
import LLD from './pages/rb/05-lld';
import Build from './pages/rb/06-build';
import Test from './pages/rb/07-test';
import Ship from './pages/rb/08-ship';
import Proof from './pages/rb/proof';
import JTProblem from './pages/jt/01-problem';
import JTMarket from './pages/jt/02-market';
import JTArchitecture from './pages/jt/03-architecture';
import JTHLD from './pages/jt/04-hld';
import JTLLD from './pages/jt/05-lld';
import JTBuild from './pages/jt/06-build';
import JTTest from './pages/jt/07-test';
import JTShip from './pages/jt/08-ship';
import JTProof from './pages/jt/proof';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/builder" element={<Builder />} />
        <Route path="/preview" element={<Preview />} />
        <Route path="/proof" element={<ProofPage />} />
        <Route path="/rb/01-problem" element={<Problem />} />
        <Route path="/rb/02-market" element={<Market />} />
        <Route path="/rb/03-architecture" element={<Architecture />} />
        <Route path="/rb/04-hld" element={<HLD />} />
        <Route path="/rb/05-lld" element={<LLD />} />
        <Route path="/rb/06-build" element={<Build />} />
        <Route path="/rb/07-test" element={<Test />} />
        <Route path="/rb/08-ship" element={<Ship />} />
        <Route path="/rb/proof" element={<Proof />} />
        <Route path="/jt/01-problem" element={<JTProblem />} />
        <Route path="/jt/02-market" element={<JTMarket />} />
        <Route path="/jt/03-architecture" element={<JTArchitecture />} />
        <Route path="/jt/04-hld" element={<JTHLD />} />
        <Route path="/jt/05-lld" element={<JTLLD />} />
        <Route path="/jt/06-build" element={<JTBuild />} />
        <Route path="/jt/07-test" element={<JTTest />} />
        <Route path="/jt/08-ship" element={<JTShip />} />
        <Route path="/jt/proof" element={<JTProof />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
