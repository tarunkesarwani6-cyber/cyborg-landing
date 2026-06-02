import { useState } from "react";
import { motion } from "framer-motion";

export default function Scanner() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [scanText, setScanText] = useState("");

  const generateResults = (name) => {
    const seed = name.length * 17;

    return {
      neural: 70 + (seed % 30),
      compatibility: 75 + (seed % 25),
      threat: seed % 2 ? "LOW" : "MEDIUM",
      id: `CYB-${1000 + seed}`,
    };
  };
  const handleScan = () => {
    if (!name.trim()) return;

    setLoading(true);
    setResult(null);

    setScanText("SCANNING DNA...");

    setTimeout(() => {
      setScanText("ANALYZING NEURAL PATHWAYS...");
    }, 1000);

    setTimeout(() => {
      setScanText("CHECKING CYBER COMPATIBILITY...");
    }, 2000);

    setTimeout(() => {
      setResult(generateResults(name));
      setLoading(false);
    }, 3500);
  };
  return (
    <section id="scanner" className="scroll-mt-24 min-h-screen flex items-center justify-center px-8 py-20">
      <div
        className="
          max-w-5xl
          w-full
          
        "
      >
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-16 items-start">

  {/* LEFT SIDE */}

  <div>

    <h2 className="text-6xl lg:text-7xl font-bold leading-none text-cyan-400 mb-4">
      BIOLOGICAL ANALYSIS SYSTEM
    </h2>

    <p className="text-gray-400 mb-10">
      Initiate neural compatibility scan for augmentation assessment.
    </p>

        <input
          type="text"
          placeholder="Enter Subject Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="
            w-full
            p-4
            rounded-xl
            bg-black/50
            border
            border-cyan-500/20
            outline-none
            text-white
          "
        />

        <button
          onClick={handleScan}
          className="
mt-6
px-8
py-4
bg-cyan-500
text-black
rounded-xl
font-bold
text-lg
tracking-wider
hover:scale-105
transition-all
"
        >
          INITIATE SCAN
        </button>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-10"
          >
            <p className="text-cyan-400 text-xl">{scanText}</p>

            <div className="mt-4 h-3 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-cyan-400"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.5 }}
              />
            </div>
          </motion.div>
        )}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 relative overflow-hidden"
          >
            <motion.div
              className="
      absolute
      left-0
      right-0
      h-[1px]
      bg-cyan-400
      opacity-70
      "
              animate={{
                y: [0, 350, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <h3 className="text-3xl text-cyan-400 mb-8">SUBJECT IDENTIFIED</h3>

            <div className="grid md:grid-cols-2 gap-10">
              {/* LEFT SIDE */}

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between">
                    <p>Neural Capacity</p>
                    <p>{result.neural}%</p>
                  </div>

                  <div className="h-3 bg-white/10 rounded-full mt-2">
                   <motion.div
  className="h-full bg-cyan-400 rounded-full"
  initial={{ width: 0 }}
  animate={{ width: `${result.neural}%` }}
  transition={{ duration: 1 }}
/>
                  </div>
                </div>

                <div>
                  <p>Cyber Compatibility</p>

                  <div className="h-3 bg-white/10 rounded-full mt-2">
                    <motion.div
  className="h-full bg-purple-400 rounded-full"
  initial={{ width: 0 }}
  animate={{ width: `${result.compatibility}%` }}
  transition={{ duration: 1.2 }}
/>
                  </div>
                </div>

                <div>
                  Threat Level :
                  <span className="ml-2 text-green-400">{result.threat}</span>
                </div>
              </div>

              {/* RIGHT SIDE */}

              <div
                className="
        p-6
        rounded-2xl
        border
        border-cyan-500/20
        bg-black/30
        backdrop-blur-xl
        "
              >
                <h4 className="text-cyan-400 text-xl mb-4">SUBJECT PROFILE</h4>

                <div className="space-y-2">
                  <p>
                    NAME:
                    <span className="ml-2 text-white">
                      {name.toUpperCase()}
                    </span>
                  </p>

                  <p>
                    ID:
                    <span className="ml-2 text-cyan-400">{result.id}</span>
                  </p>

                  <p>
                    CLASS:
                    <span className="ml-2 text-purple-400">AUGMENTED</span>
                  </p>

                  <p>
                    STATUS:
                    <span className="ml-2 text-green-400">READY</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Recommendations */}

            <div
              className="
      mt-10
      p-6
      rounded-2xl
      border
      border-cyan-500/20
      bg-black/20
      "
            >
              <h4 className="text-cyan-400 text-xl mb-4">
                RECOMMENDED UPGRADES
              </h4>

              <div className="space-y-2">
                <p>✓ Neural Accelerator</p>

                <p>✓ Cyber Vision Mk-II</p>

                <p>✓ Reflex Booster</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
      <div className="relative flex justify-center items-center min-h-[500px]">
<div
  className="
  absolute
  w-[350px]
  h-[350px]
  bg-cyan-500/5
  blur-[140px]
  rounded-full
  "
/>
 <motion.div
  animate={{
    rotate: 360,
  }}
  transition={{
    duration: 15,
    repeat: Infinity,
    ease: "linear",
  }}
  className="
  w-80
  h-80
  rounded-full
  border-2
  border-cyan-500
  flex
  items-center
  justify-center
  relative
  "
>

   <>
  <div
    className="
    w-60
    h-60
    rounded-full
    border
    border-cyan-400
    "
  />
 
  <motion.div
  className="
  absolute
  left-1/2
  w-[2px]
  h-60
  bg-cyan-400
  -translate-x-1/2
  "
  animate={{
    rotate: 360,
  }}
  transition={{
    duration: 4,
    repeat: Infinity,
    ease: "linear",
  }}
/>
<div
  className="
  absolute
  text-center
  "
>
  {result ? (
    <>
      <p className="text-cyan-400 text-4xl font-bold">
        {result.neural}%
      </p>

      <p className="text-gray-400 text-sm">
        DNA MATCH
      </p>
    </>
  ) : (
    <>
      <p className="text-cyan-400 text-xl">
        HUMAN
      </p>

      <p className="text-gray-400 text-sm">
        SCAN ACTIVE
      </p>
    </>
  )}
</div>
</>

</motion.div>
{result && (
  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="
    absolute
    bottom-10
    text-cyan-400
    tracking-[0.3em]
    text-sm
    "
  >
    SCAN COMPLETE
  </motion.p>
)}
    </div></div></div></section>
  );
}
