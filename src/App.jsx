import { useEffect, useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './component/Home'
import CountryDetails from './component/CountryDetails'
import CountryRegion from './component/CountryRegion'
import Header from './component/Header'

function App() {

 const [posts, setPosts] =useState([]);
  const [ search, setSearch] = useState("");
  const [filters, setFilters] =useState("ALL");


  useEffect(()=>{
    fetch("https://restcountries.com/v3.1/all?fields=name,cca3,flags,region,borders,independent")
    .then((res )=> res.json())
    .then((data) => setPosts(data));
  },[]);

  return (
    <>
    <Header  search={search} setSearch={setSearch}  setFilters={setFilters}/>
       <Routes>
            <Route path="/" element={<Home posts={posts} search={search} filters={filters} />} />
            <Route path="/country/:countryName" element={<CountryDetails/>}/>
            <Route path="/country-region" element={<CountryRegion/>} />
            
            </Routes>   
        
    </>
  )
}

export default App
