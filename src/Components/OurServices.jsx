import ServiceSectionButton from './Shared/ServiceSectionButton';
import Button from './Shared/Button';

const OurServices = () => {
    return (
        <div className='my-10'>
            <div className='flex justify-between border-b pb-8 items-end mb-10'>
                <div className='flex gap-2 items-end'>
                    <h1 className='text-8xl font-semibold'>Our</h1>
                    <div className='size-25 rounded-2xl bg-teal-200'></div>
                    <h1 className='text-8xl font-semibold'>Services</h1>
                </div>
                <div>
                    <Button btnText={"View All Services"}></Button>
                </div>
            </div>
            <div className='grid grid-cols-2'>
                <ServiceSectionButton btnText={"Digital PR1"}></ServiceSectionButton>
                <ServiceSectionButton btnText={"Organic Social Content"}></ServiceSectionButton>
                <ServiceSectionButton btnText={"Search & Growth Strategy"}></ServiceSectionButton>
                <ServiceSectionButton btnText={"Content Experience"}></ServiceSectionButton>
                <ServiceSectionButton btnText={"Data & Insights"}></ServiceSectionButton>
                <ServiceSectionButton btnText={"Onsite SEO"}></ServiceSectionButton>
            </div>
        </div>
    );
};

export default OurServices;