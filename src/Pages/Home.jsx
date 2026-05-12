import Footer from '../Components/Footer';
import HeroSection from '../Components/HeroSection';
import OurServices from '../Components/OurServices';
import SecondSection from '../Components/SecondSection';
import ThirdSection from '../Components/ThirdSection';
import TopHeader from '../Components/TopHeader';

const Home = () => {
    return (
        <div className='bg-yellow-50'>
            <div className='max-w-325 mx-auto py-2 flex flex-col gap-2'>
                <TopHeader />
                <HeroSection></HeroSection>
                <SecondSection></SecondSection>
                <ThirdSection></ThirdSection>
                <OurServices></OurServices>
                <Footer></Footer>
            </div>
        </div>
    );
};

export default Home;