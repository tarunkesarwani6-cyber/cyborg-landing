import { motion } from "framer-motion";
import cyborg from "../assets/cyborg.png";
import { useEffect, useState } from "react";

export default function Hero() {
  const particles = Array.from({ length: 20 }).map(() => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
  }));
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      setMousePos({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMove);

    return () => window.removeEventListener("mousemove", handleMove);
  }, []);
  return (
    <section id="home" className="scroll-mt-24 relative grid-bg min-h-screen flex items-center px-8 lg:px-16 overflow-hidden">
      {" "}
      <div
        className="
    fixed
    pointer-events-none
    w-[300px]
    h-[300px]
    rounded-full
    bg-cyan-500/10
    blur-[120px]
    z-0
  "
        style={{
          left: mousePos.x - 150,
          top: mousePos.y - 150,
        }}
      />
      {particles.map((particle, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
          }}
        />
      ))}
      <div className="max-w-7xl mx-auto w-full">
        <div
className="
grid
grid-cols-1
lg:grid-cols-2
gap-12
lg:gap-20
items-center
"
>  {/* LEFT CONTENT */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative z-20"
          >
            <div
              className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                border
                border-cyan-500/30
                bg-cyan-500/10
                text-cyan-400
                mb-8
                backdrop-blur-md
              "
            >
              Neural Interface v2.5
            </div>

            <h1
className="
text-5xl
sm:text-6xl
md:text-7xl
lg:text-8xl
xl:text-[110px]
font-bold
leading-[0.9]
"
>  THE
              <br />
              FUTURE
              <br />
              IS NOT
              <br />
              <span
                className="
                  text-cyan-400
                  drop-shadow-[0_0_30px_rgba(34,211,238,0.8)]
                "
              >
                HUMAN
              </span>
            </h1>

            <p
              className="
                mt-8
                text-gray-400
                text-lg
                lg:text-xl
                max-w-md
leading-relaxed
              "
            >
              Cybernetic evolution begins here. Upgrade your body, enhance your
              mind, and transcend biological limitations.
            </p>

            <button
              className="
                mt-10
                px-8
                py-4
                rounded-xl
                bg-cyan-500
                text-black
                font-bold
                tracking-wider
                transition-all
                duration-300
                hover:scale-105
                hover:shadow-[0_0_40px_rgba(34,211,238,0.8)]
              "
            >
              BEGIN EVOLUTION →
            </button>
          </motion.div>

          {/* RIGHT CONTENT */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative flex justify-center"
          >
            {/* Background Glow */}

            <div
              className="
                absolute
                w-[600px]
                h-[600px]
                bg-cyan-500/10
                blur-[180px]
                rounded-full
              "
            />

            <div
              className="
                absolute
                w-[450px]
                h-[450px]
                bg-purple-500/10
                blur-[140px]
                rounded-full
              "
            />

            {/* Floating Image */}
            <motion.div
              className="
absolute
left-0
right-0
h-[1px]
bg-cyan-400/80
blur-[1px]
z-20
"
              animate={{
                y: [0, 650, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <motion.img
              src={cyborg}
              alt="Cyborg"
              className="
                relative
                z-10
                w-[500px]
                lg:w-[600px]
                drop-shadow-[0_0_40px_rgba(34,211,238,0.25)]
              "
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Floating Stats Card */}

            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
absolute
top-20
right-0
z-20
p-5
rounded-2xl
backdrop-blur-xl
bg-black/30
backdrop-blur-2xl
shadow-[0_0_30px_rgba(34,211,238,0.15)]
border
border-cyan-500/20
w-60
"
            >
              <h3 className="text-cyan-400 font-bold mb-4">Neural Status</h3>

              <div className="space-y-3 text-sm">
                <div>
                  <p>Power</p>
                  <div className="h-2 bg-white/10 rounded-full mt-1">
                    <div className="h-full w-[92%] bg-cyan-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <p>Intelligence</p>
                  <div className="h-2 bg-white/10 rounded-full mt-1">
                    <div className="h-full w-[98%] bg-purple-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <p>Reflexes</p>
                  <div className="h-2 bg-white/10 rounded-full mt-1">
                    <div className="h-full w-[88%] bg-cyan-400 rounded-full" />
                  </div>
                </div>
              </div>

              <p className="mt-4 text-cyan-300 text-xs">STATUS: READY</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
