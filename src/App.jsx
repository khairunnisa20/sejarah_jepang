// App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Timeline from './Pages/Timeline';
import Tokoh from './Pages/Tokoh';
import Galery from './Pages/Galery';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer'; 
import Organisasi from './Pages/Organisasi';
import Dampak from './Pages/Dampak';

function App() {
  return (
    <Router>
        <div className="min-h-screen flex flex-col"> 
          <Navbar /> 
            
            {/* KRUSIAL: Tambahkan pt-20 DI SINI untuk menggeser semua konten ke bawah Navbar */}
            <main className="flex-grow pt-20"> 
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/timeline" element={<Timeline />} />
                    <Route path="/tokoh" element={<Tokoh />} />
                    <Route path="/galeri" element={<Galery />} />
                    <Route path="/organisasi" element={<Organisasi />} />
                    <Route path="/dampak" element={<Dampak />} />
                </Routes>
            </main>
            
            <Footer /> 
        </div>
    </Router>
  );
}
export default App;