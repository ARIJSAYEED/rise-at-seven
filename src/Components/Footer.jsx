import { MdArrowOutward } from "react-icons/md";
import logo from "../assets/logo.png"
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
    return (
        <div className="bg-black py-16 px-8 space-y-30 rounded-2xl">
            <div className="text-white flex gap-10">
                <div className="w-3/6 space-y-4">
                    <h1 className="text-4xl font-semibold">Stay updated with Rise news</h1>
                    <label className="flex bg-neutral-900 rounded-full px-5 py-2 mr-40 items-center">
                        <input className="text-2xl font-semibold border-none" placeholder="Your Email Address" type="text" />
                        <span className="bg-teal-200 p-4 rounded-full hover:bg-white hover:rotate-90 ease-in-out duration-150">
                            <MdArrowOutward className="text-xl text-black "></MdArrowOutward>
                        </span>
                    </label>
                    <div className="grid grid-cols-10 gap-2 *:hover:rounded-sm">
                        <div className="text-black bg-white flex gap-2 py-1 px-1 rounded-2xl cursor-pointer">
                            <FaFacebookF></FaFacebookF>
                            <span>
                                <MdArrowOutward></MdArrowOutward>
                            </span>
                        </div>
                        <div className="text-black bg-white flex gap-2 py-1 px-1 rounded-2xl cursor-pointer">
                            <FaXTwitter></FaXTwitter>
                            <span>
                                <MdArrowOutward></MdArrowOutward>
                            </span>
                        </div>
                        <div className="text-black bg-white flex gap-2 py-1 px-1 rounded-2xl cursor-pointer">
                            <FaLinkedinIn></FaLinkedinIn>
                            <span>
                                <MdArrowOutward></MdArrowOutward>
                            </span>
                        </div>
                        <div className="text-black bg-white flex gap-2 py-1 px-1 rounded-2xl cursor-pointer">
                            <FaYoutube></FaYoutube>
                            <span>
                                <MdArrowOutward></MdArrowOutward>
                            </span>
                        </div>
                        <div className="text-black bg-white flex gap-2 py-1 px-1 rounded-2xl cursor-pointer">
                            <FaTiktok></FaTiktok>
                            <span>
                                <MdArrowOutward></MdArrowOutward>
                            </span>
                        </div>
                        <div className="text-black bg-white flex gap-2 py-1 px-1 rounded-2xl cursor-pointer">
                            <FaInstagram></FaInstagram>
                            <span>
                                <MdArrowOutward></MdArrowOutward>
                            </span>
                        </div>
                    </div>

                </div>
                <div className="flex justify-between w-4/7">
                    <div className="text-white border-l px-2 *:text-2xl *:font-semibold border-neutral-200 *:hover:text-teal-200 cursor-pointer">
                        <p>Services</p>
                        <p>Work</p>
                        <p>About</p>
                        <p>Culture</p>
                        <p>Meet The Riser</p>
                    </div>
                    <div className="text-white border-l px-2 *:text-2xl *:font-semibold border-neutral-200 *:hover:text-teal-200 cursor-pointer">
                        <p>Testimonial</p>
                        <p>Blog & Resources</p>
                        <p>Webinars</p>
                        <p>Careers</p>
                    </div>
                    <div className="text-white border-l px-2 *:text-2xl *:font-semibold border-neutral-200 *:hover:text-teal-200 cursor-pointer">
                        <p>Sheffield</p>
                        <p>Manchester</p>
                        <p>London</p>
                        <p>New York</p>
                        <p>Contact</p>
                    </div>
                </div>
            </div>
            <div>
                <div>
                    <img className="invert brightness-0" src={logo} alt="" />
                </div>
                <div>
                    
                </div>
            </div>
        </div>
    );
};

export default Footer;