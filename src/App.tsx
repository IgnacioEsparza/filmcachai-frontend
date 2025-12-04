import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import HomePage from './pages/HomePage';
import WatchedPage from './pages/WatchedPage';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/watched" element={<WatchedPage />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
