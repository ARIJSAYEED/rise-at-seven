import { motion } from "motion/react"

const TopHeader = () => {
    return (
        <motion.button
            whileHover={{
                scale: 1.01,
                borderRadius: "8px",
            }}
            whileTap={{
                scale: 0.9
            }}
            transition={{
                duration: 0.5,
                type: "spring"
            }}
            className="btn shadow-none border-0 w-full bg-[#B2F6E3] font-semibold py-2 text-sm rounded-full hover:rounded-xl">🚨 Where are your customers actually searching? Download the report
        </motion.button>
    );
};

export default TopHeader;