import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { OverviewScreen } from './screens/OverviewScreen';
import { InsightScreen } from './screens/InsightScreen';
import './App.css'; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/overview" replace />} />
        
        <Route path="/overview" element={<OverviewScreen />} />
        <Route path="/insights" element={<InsightScreen />} />
      </Routes>
    </Router>
  )
}

export default App