import { useState } from 'react'
import { Sidebar } from './components/Sidebar.jsx'
import { Home } from './pages/Home.jsx'

function App() {

  return (
    <div className='min-h-screen bg-[#020b1d] text-white'>
      <Sidebar />

      <main className='min-h-screen pl-64'>
        <Home />
      </main>
    </div>
  )
}

export default App
