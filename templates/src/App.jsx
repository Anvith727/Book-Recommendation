import { useState } from "react";
import Footer from './components/Footer'
import Hero from './components/Hero'
import Topbooks from './components/Topbooks'

export default function Home(){
    const [search, setSearch] = useState("");
    return(
        <>
            <div className='bg-[url("https://assets.prebuiltui.com/images/components/hero-section/hero-purlecyan-gradientimg.png")] bg-cover bg-center bg-no-repeat min-h-screen'>
                <Hero search={search} setSearch={setSearch} />
                <Topbooks search={search}/>
                <Footer />
            </div>
        </>
    )
}