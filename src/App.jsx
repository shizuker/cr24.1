// App.jsx
import { Route, Routes } from 'react-router-dom';
import Navigation from './components/Navigation';

import Home from './components/Home';
import Menu from './components/Menu';
import Order from './components/Order';

function App() {
  return (
    <div>
      <h1>Пицца-Экспресс</h1>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/order" element={<Order />} />
      </Routes>
    </div>
  );
}

export default App;