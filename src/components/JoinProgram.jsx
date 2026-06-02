import { useState } from "react";
import { motion } from "framer-motion";

export default function JoinProgram() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [specialization, setSpecialization] = useState("");

  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);

  const analyzeSubject = () => {
    setResult({
      neural: Math.floor(Math.random() * 15) + 85,
      compatibility: Math.floor(Math.random() * 10) + 90,
    });
  };

  const startScan = () => {
    if (!name || !email || !specialization) {
      alert("Complete all fields first");
      return;
    }

    setIsScanning(true);
    setShowResult(false);
    setResult(null);
    setProgress(0);

    let value = 0;

    const interval = setInterval(() => {
      value += 10;
      setProgress(value);

      if (value >= 100) {
        clearInterval(interval);

        analyzeSubject();

        setTimeout(() => {
          setIsScanning(false);
          setShowResult(true);
        }, 500);
      }
    }, 250);
  };

  return (
    <section id="join" className="scroll-mt-24 relative min-h-screen grid-bg overflow-hidden px-8 lg:px-20 py-32">

      <div className="absolute right-20 top-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
          text-5xl
          md:text-7xl
          font-bold
          text-cyan-400
          leading-none
          mb-6
          "
        >
          JOIN THE
          <br />
          PROGRAM
        </motion.h2>

        <p className="text-gray-400 text-xl mb-16 max-w-2xl">
          Submit your biological profile for cybernetic enhancement
          assessment and neural compatibility verification.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* LEFT PANEL */}

          <div
            className="
            border
            border-cyan-500/20
            rounded-3xl
            bg-black/40
            backdrop-blur-md
            p-8
            "
          >
            <h3 className="text-cyan-400 text-3xl mb-8">
              SUBJECT REGISTRATION
            </h3>

            <div className="space-y-5">

              <input
                type="text"
                placeholder="Subject Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="
                w-full
                bg-transparent
                border
                border-cyan-500/20
                rounded-xl
                px-5
                py-4
                outline-none
                focus:border-cyan-400
                "
              />

              <input
                type="email"
                placeholder="Neural Contact Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="
                w-full
                bg-transparent
                border
                border-cyan-500/20
                rounded-xl
                px-5
                py-4
                outline-none
                focus:border-cyan-400
                "
              />

              <select
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="
                w-full
                bg-black
                border
                border-cyan-500/20
                rounded-xl
                px-5
                py-4
                outline-none
                "
              >
                <option value="">Choose Specialization</option>
                <option>Combat Unit</option>
                <option>Cyber Engineer</option>
                <option>AI Researcher</option>
                <option>Neural Architect</option>
                <option>System Hacker</option>
              </select>

              <button
                onClick={startScan}
                disabled={isScanning}
                className="
                w-full
                bg-cyan-500
                text-black
                py-4
                rounded-xl
                font-bold
                hover:scale-105
                transition-all
                "
              >
                {isScanning
                  ? `SCANNING ${progress}%`
                  : "REQUEST AUGMENTATION"}
              </button>

              {isScanning && (
                <div className="mt-4">

                  <div className="flex justify-between mb-2">
                    <span>Neural Analysis</span>
                    <span>{progress}%</span>
                  </div>

                  <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-400 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                </div>
              )}

            </div>
          </div>

          {/* RIGHT PANEL */}

          <div
            className="
            border
            border-cyan-500/20
            rounded-3xl
            bg-black/40
            backdrop-blur-md
            p-8
            "
          >

            <h3 className="text-cyan-400 text-3xl mb-8">
              ANALYSIS TERMINAL
            </h3>

            {isScanning ? (

              <div className="text-green-400 font-mono space-y-3">

                <p>{">"} Accessing CYBORG-X database...</p>
                <p>{">"} Mapping neural pathways...</p>
                <p>{">"} Checking cybernetic compatibility...</p>
                <p>{">"} Synchronizing biological systems...</p>
                <p>{">"} Neural Analysis {progress}%</p>

              </div>

            ) : !showResult ? (

              <div className="text-gray-500 space-y-3">
                <p>{">"} Awaiting subject registration...</p>
                <p>{">"} Neural scanner idle</p>
                <p>{">"} No active candidates</p>
              </div>

            ) : (

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-5"
              >

                <p>
                  Name:
                  <span className="text-cyan-400 ml-2">
                    {name}
                  </span>
                </p>

                <p>
                  Neural Capacity:
                  <span className="text-cyan-400 ml-2">
                    {result.neural}%
                  </span>
                </p>

                <p>
                  Compatibility:
                  <span className="text-purple-400 ml-2">
                    {result.compatibility}%
                  </span>
                </p>

                <p>
                  Specialization:
                  <span className="text-cyan-400 ml-2">
                    {specialization}
                  </span>
                </p>

                <div className="pt-4 border-t border-cyan-500/20">

                  <p className="text-gray-400 mb-2">
                    STATUS
                  </p>

                  <h2
                    className="
                    text-green-400
                    text-6xl
                    font-bold
                    animate-pulse
                    drop-shadow-[0_0_20px_rgba(34,197,94,0.8)]
                    "
                  >
                    ACCEPTED
                  </h2>

                </div>

              </motion.div>

            )}

          </div>

        </div>

      </div>

    </section>
  );
}