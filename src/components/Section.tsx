import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Section({
  children,
}: {
  children: React.ReactNode;
}) {
  const { ref, inView } = useInView({
    threshold: 0.3,
  });

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: 100,
      }}
      animate={{
        opacity: inView ? 1 : 0,
        y: inView ? 0 : 100,
      }}
      transition={{
        duration: 0.8,
      }}
    >
      {children}
    </motion.div>
  );
}