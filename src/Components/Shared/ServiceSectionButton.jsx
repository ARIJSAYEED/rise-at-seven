
const ServiceSectionButton = ({ btnText }) => {
    return (
        <div>
            <div className='py-2 px-5 hover:bg-teal-200 rounded-full'>
                <h1 className='text-5xl font-semibold'>{btnText}</h1>
            </div>
        </div>
    );
};

export default ServiceSectionButton;