import Clients from "./Shared/Clients";

const SecondSection = () => {
    return (
        <div className='flex items-center my-10 px-5'>
            <div className="w-1/6">
                <h1 className='text-xl font-semibold'>The agency behind</h1>
            </div>
            <div className="w-5/6">
                <Clients></Clients>
            </div>
        </div>
    );
};

export default SecondSection;