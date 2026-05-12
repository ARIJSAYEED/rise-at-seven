import Button from './Shared/Button';

const ThirdSection = () => {
    return (
        <div className='flex justify-between py-12 px-5 my-10'>
            <div>
                <h1 className='leading-none text-2xl font-semibold'>A global team of search-first content marketers <br /> engineering semantic relevancy & category <br /> signals for both the internet and people</h1>
            </div>
            <div>
                <div>
                    <h1 className='text-7xl font-semibold'>Driving Demand &</h1>
                    <div className='flex items-end gap-2'>
                        <h1 className='text-7xl font-semibold -mt-3'>Discovery</h1>
                    <div className='size-20 rounded-2xl bg-teal-200'></div>
                    </div>
                </div>
                <div className='flex gap-2'>
                    <Button btnText={"Our Story"}></Button>
                    <Button btnText={"Our Services"}></Button>
                </div>
            </div>
        </div>
    );
};

export default ThirdSection;