import {motion} from "framer-motion";

const FadeInScroll = ({children}: any) => {
  return (
    <motion.div
    initial={{opacity: 0}}
    whileInView={{opacity: 1}}
    viewport={{once: true, amount: 0.5}}
    transition={{duration: 0.7}}
    >
      {children}
    </motion.div>
  )
};

export default FadeInScroll
