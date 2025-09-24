
import { Suspense } from 'react'
import './App.css'
import Countries from './components/Countries'

function App() {
  

  const allData = fetch('https://openapi.programming-hero.com/api/all')
    .then(res => res.json())

  return (
    <>
      
      <Suspense fallback={<p> Wait untill the data loads....... </p>}>
        <Countries allData={allData}></Countries>
        
      </Suspense>

      
      
    </>
  )
}

export default App
