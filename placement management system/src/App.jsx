import './App.css'
import Register from './components/Pages/Registration/register'

function App() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <aside style={{ width: '200px', padding: '20px', borderRight: '1px solid #ddd', background: '#f8fafc' }}>
        <h3 style={{ marginTop: 0 }}>Placement Management System</h3>
        <p style={{ margin: '8px 0' }}>Home</p>
        <p style={{ margin: '8px 0' }}>Students</p>
        <p style={{ margin: '8px 0' }}>Companies</p>
        <p style={{ margin: '8px 0' }}>Settings</p>
      </aside>
      <div style={{ flex: 1 }}>
        <Register />
      </div>
    </div>
  )
}

export default App
