import { motion } from 'framer-motion';

const FloatingElements = () => {
  const elements = [
    { icon: '⚛️', x: '10%', y: '20%', delay: 0 },
    { icon: '🚀', x: '85%', y: '15%', delay: 0.5 },
    { icon: '💻', x: '5%', y: '60%', delay: 1 },
    { icon: '⭐', x: '90%', y: '70%', delay: 1.5 },
    { icon: '🔥', x: '15%', y: '85%', delay: 2 },
    { icon: '✨', x: '80%', y: '45%', delay: 2.5 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el, index) => (
        <motion.div
          key={index}
          className="absolute text-2xl sm:text-3xl opacity-20"
          style={{ left: el.x, top: el.y }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 6 + index,
            repeat: Infinity,
            delay: el.delay,
            ease: 'easeInOut',
          }}
        >
          {el.icon}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingElements;
