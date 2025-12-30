import React from 'react'
import Navbar from './Navbar'
import Head from './Head'
import Landingpage from './landingpage'
import { Cards } from './Cards'
import Footer from './footer'
import Landingpage2 from './Landingpage2'
import Card1 from './Card1'
import Card2 from './Card2'
import Card3 from './Card3'
import Footer1 from './Footer1'

const App = () => {
  return (
    <>
    <div>
      <Head/>
      </div>
      <div>
        <Navbar/>
      </div>
      <div>
        <Landingpage/>
      </div>
      <div>
        <Cards/>
      </div>
      <div>
        <Footer/>
      </div>
      <div>
        <Landingpage2/>
      </div>
      <div>
        <Card1/>
      </div>
      <div>
        <Card2/>
      </div>
      <div>
        <Card3/>
      </div>
      <div>
        <Footer1/>
      </div>
      </>
  )
}

export default App