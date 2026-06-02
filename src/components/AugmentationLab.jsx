import { useState } from "react";
import { motion } from "framer-motion";

export default function AugmentationLab() {
  const [installed, setInstalled] = useState([]);

  const upgrades = [
    {
      id: 1,
      name: "Neural Accelerator",
      stat: "+20 Intelligence",
      icon: "🧠",
    },
    {
      id: 2,
      name: "Cyber Vision Mk-II",
      stat: "+15 Accuracy",
      icon: "👁️",
    },
    {
      id: 3,
      name: "Reflex Booster",
      stat: "+25 Speed",
      icon: "⚡",
    },
    {
      id: 4,
      name: "Titanium Skeleton",
      stat: "+30 Strength",
      icon: "🦾",
    },
  ];

  const installUpgrade = (upgrade) => {
    if (installed.includes(upgrade.name)) return;

    setInstalled([...installed, upgrade.name]);
  };

  return (
    <section id="lab" className="scroll-mt-24 min-h-screen px-8 py-24 relative overflow-hidden">

      {/* Background Glow */} 
      <div
        className="
        absolute
        top-20
        right-20
        w-[400px]
        h-[400px]
        bg-cyan-500/5
        blur-[140px]
        rounded-full
        "
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <h2
          className="
          text-6xl
          lg:text-7xl
          font-bold
          text-cyan-400
          leading-none
          "
        >
          AUGMENTATION
          <br />
          LAB
        </h2>

        <p className="text-gray-400 mt-6 max-w-2xl">
          Install advanced cybernetic enhancements and upgrade
          your biological limitations.
        </p>

        {/* Upgrade Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {upgrades.map((upgrade) => (
            <motion.div
              key={upgrade.id}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="
              p-8
              rounded-3xl
              border
              border-cyan-500/20
              bg-black/30
              backdrop-blur-xl
              relative
              overflow-hidden
              "
            >

              {/* Glow */}
              <div
                className="
                absolute
                inset-0
                bg-cyan-500/5
                opacity-0
                hover:opacity-100
                transition-all
                duration-300
                "
              />

              <div className="relative z-10">

                <div className="text-6xl mb-4">
                  {upgrade.icon}
                </div>

                <h3 className="text-cyan-400 text-xl mb-3">
                  {upgrade.name}
                </h3>

                <p className="text-gray-400 mb-6">
                  {upgrade.stat}
                </p>

                <button
                  onClick={() => installUpgrade(upgrade)}
                  disabled={installed.includes(upgrade.name)}
                  className={`
                    w-full
                    py-3
                    rounded-xl
                    font-bold
                    transition-all
                    ${
                      installed.includes(upgrade.name)
                        ? "bg-green-500 text-black"
                        : "bg-cyan-500 text-black hover:scale-105"
                    }
                  `}
                >
                  {installed.includes(upgrade.name)
                    ? "INSTALLED ✓"
                    : "INSTALL"}
                </button>

              </div>

            </motion.div>
          ))}

        </div>

        {/* Active Augmentations */}

        <div
          className="
          mt-20
          p-8
          rounded-3xl
          border
          border-cyan-500/20
          bg-black/30
          backdrop-blur-xl
          "
        >

          <h3 className="text-3xl text-cyan-400 mb-8">
            ACTIVE AUGMENTATIONS
          </h3>

          {installed.length === 0 ? (
            <p className="text-gray-500">
              No augmentations installed.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">

              {installed.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  className="
                  p-4
                  rounded-xl
                  border
                  border-cyan-500/20
                  bg-cyan-500/5
                  "
                >
                  ✓ {item}
                </motion.div>
              ))}

            </div>
          )}

        </div>

      </div>
    </section>
  );
}