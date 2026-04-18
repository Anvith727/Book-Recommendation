
import { IoBookSharp } from "react-icons/io5";



const Hero = ({ search, setSearch }) => {
    

    return (
        <>
            <section className=''>
                 <nav className='flex items-center justify-between w-full md:px-16 lg:px-24 xl:px-32 py-4'>
                    
                    <h1 className="flex gap-1 text-3xl font-black tracking-tight items-center">
                        <IoBookSharp className="text-3xl"/>
                        Bibliothek
                    </h1>


                    <button className='max-md:hidden px-6 py-2.5 bg-neutral-800 hover:bg-neutral-900 active:scale-95 rounded-full text-white text-sm cursor-pointer'>Explore</button>

                    {/* <button aria-label='menu burger' className='size-6 md:hidden' onClick={() => setMenuOpen(true)}>
                        <svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='lucide lucide-align-justify'>
                            <path d='M3 12h18M3 18h18M3 6h18' />
                        </svg>
                    </button> */}
                </nav>

                <div className='flex flex-col items-center justify-between mt-9'>
                    <h1 className='text-neutral-800 text-4xl md:text-6xl/16 max-w-4xl text-center leading-tight tracking-tight'>
                        Discover Your Next <br /> Favorite Book.
                    </h1>

                    <div className='mt-10 w-full flex flex-col items-center justify-center'>
                        <div className='bg-[#262626] rounded-2xl p-4 sm:p-6 w-full max-w-[800px] mb-12'>
                        
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Good Books, One Click Away..."
                            className="w-full bg-transparent text-neutral-200 text-sm outline-none"
                        />

                        <button className='ml-auto flex items-center justify-center w-9 h-9 rounded-full transition-colors border border-neutral-700'>
                            <svg width="7" height="8" viewBox="0 0 7 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 1A1 1 0 0 1 1.5.136l4.848 2.799a1 1 0 0 1 0 1.732L1.5 7.465A1 1 0 0 1 0 6.599z" fill="#737373"/></svg>
                        </button>
                        </div>
                    </div>         
                </div> 
            </section>
        </>
    )
}

export default Hero;