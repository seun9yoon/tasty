import { useEffect, useState } from 'react'
import './App.css'
import Card from './components/Card'
import { Route, Routes } from 'react-router-dom'
import NavBar from './components/Navbar'

function App() {
  const [hidengem, setHidengem] = useState([])

  useEffect(() => {
    async function fe() {
      try{
        const res = await fetch('http://localhost:3000/places')
        const data = await res.json()
        console.log('data',data)
        setHidengem(data.places)
        console.log('dataP',data.places)
      }catch(error){
        console.error(error)
      }
    }
    fe();
  }, [])
  // console.log(hidengem)

  return (
    <div className="flex flex-col w-screen h-screen bg-blue-200 gap-3">
      <div className="shrink-0">
        <NavBar />
      </div>
      <div className='flex flex-col w-4/5 mx-auto gap-1'>
        <section className='flex flex-col gap-[10px] border-2 p-[10px]'>
          <h2 className='text-center'>찜한 맛집</h2>
        </section>

        <section className='flex flex-col gap-[10px] border-2 p-[10px]'>
          <h2 className='text-center'>맛집 목록</h2>
          <div className='grid grid-cols-[repeat(5,minmax(100px,1fr))] justify-items-center gap-[10px]'>
            <Routes>
              <Route path = '/' element = {
                hidengem.map((el) => 
                <Card key = {el.id} el = {el}/>
              )}/>
            </Routes>
          </div>
        </section>

      </div>
    </div>
  )
}

export default App
