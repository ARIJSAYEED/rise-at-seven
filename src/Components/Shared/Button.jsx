import { MdArrowOutward } from "react-icons/md";
import { motion } from "motion/react"

const Button = ({ btnText }) => {
    return (
        <motion.button
            whileHover={{
                scale: 1.1,
                borderRadius: "8px",
            }}
            whileTap={{
                scale: 0.9
            }}
            transition={{
                duration: 0.5,
                type: "spring"
            }}
            className="flex gap-1 items-center bg-white font-semibold px-5 py-3 text-[16px] rounded-full cursor-pointer"
        >
            {btnText} <MdArrowOutward />
        </motion.button>
    );
};
export default Button;

