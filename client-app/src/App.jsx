import { useEffect, useState } from 'react'

function App() {
  const [message, setMessage] = useState('Loading backend data...')

  useEffect(() => {
    // Apne chal rahe local backend server se data fetch kar rahe hain
    fetch('https://my-free-fullstack-app.onrender.com')
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => setMessage('Backend se connect nahi ho paya!'))
  }, [])

  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh', 
      backgroundColor: '#f4f6f9',
      margin: 0
    }}>
      <div style={{
        padding: '30px',
        borderRadius: '8px',
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#1e293b' }}>100% Free Full-Stack Website</h1>
        <p style={{ color: '#3b82f6', fontWeight: 'bold', fontSize: '18px' }}>{message}</p>
      </div>
    </div>
  )
}

export default App