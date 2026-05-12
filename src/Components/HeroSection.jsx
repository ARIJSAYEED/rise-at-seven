import Navbar from './Shared/Navbar';
import img from '../assets/heroImg.jpg'

const HeroSection = () => {
    return (
        <div className="rounded-2xl bg-gray-300 bg-[url('/heroImg.jpg')] bg-no-repeat bg-cover">
            <div className='backdrop-blur-xl p-4 space-y-10 rounded-full'>

                <Navbar />
                <div>
                    <p className='text-center leading-none text-white uppercase font-normal text-sm'>#1 Most recommended <br /> content marketing agency</p>
                </div>
                <div className='text-white flex flex-col items-center justify-center text-center space-y-5'>
                    <h1 className='text-9xl font-semibold'>We Create</h1>
                    <div className='flex -mt-8 items-start gap-4'>
                        <h1 className='text-9xl font-semibold'>Category</h1>
                        <img className='h-30 w-30 border inline rounded-2xl object-cover' src={img} alt="" />
                        <h1 className='text-9xl font-semibold'>Leaders</h1>
                    </div>
                    <p className='text-3xl font-semibold'>on every searchable platform</p> 
                </div>
                
                {/* footer  */}
                <div className='flex justify-between text-white font-medium'>
                    <div>
                        <h1>Organic media planners creating, distributing & optimising <br /> search-first content for SEO, Social, PR, Ai and LLM search</h1>
                    </div>
                    <div>
                        <h1>4 Global Offices serving <br />UK, USA (New York) & EU</h1>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;