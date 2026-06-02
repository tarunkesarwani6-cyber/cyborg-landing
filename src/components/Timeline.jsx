import { motion } from "framer-motion";

const logs = [
  {
    date: "2026.01.04",
    type: "SCAN",
    color: "text-cyan-400",
    text: "Biological subject registered into CYBORG-X database.",
  },
  {
    date: "2026.01.10",
    type: "INSTALL",
    color: "text-green-400",
    text: "Neural Interface v2.5 successfully integrated.",
  },
  {
    date: "2026.02.03",
    type: "UPGRADE",
    color: "text-purple-400",
    text: "Cyber Vision Mk-II activated.",
  },
  {
    date: "2026.02.18",
    type: "SYNC",
    color: "text-cyan-400",
    text: "Neural synchronization reached 99%.",
  },
  {
    date: "2026.03.01",
    type: "WARNING",
    color: "text-red-400",
    text: "Human dependency reduced below critical threshold.",
  },
  {
    date: "2026.03.15",
    type: "COMPLETE",
    color: "text-lime-400",
    text: "Evolution process completed successfully.",
  },
];

export default function SystemLogs() {
  return (
    <section id="timeline" className="scroll-mt-24 relative min-h-screen grid-bg overflow-hidden py-32 px-8 lg:px-20">

      {/* Background Glow */}
      <div className="absolute top-40 left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px]" />

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2
            className="
            text-4xl
            md:text-6xl
            text-cyan-400
            font-bold
            leading-none
            "
          >
            MISSION
            <br />
            ARCHIVE
          </h2>

          <p className="text-gray-400 text-lg mt-5 max-w-2xl">
            Classified records documenting cybernetic upgrades,
            neural synchronization events and subject evolution.
          </p>
        </motion.div>

        {/* Terminal */}
        <div
          className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-cyan-500/20
          bg-black/50
          backdrop-blur-md
          "
        >

          {/* Scan Line */}
          <div
            className="
            absolute
            inset-0
            bg-gradient-to-b
            from-transparent
            via-cyan-500/5
            to-transparent
            animate-pulse
            pointer-events-none
            "
          />

          {/* Header */}
          <div
            className="
            flex
            items-center
            gap-3
            border-b
            border-cyan-500/20
            px-6
            py-4
            "
          >
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />

            <span className="text-cyan-400 ml-3">
              CYBORG-X // CLASSIFIED RECORDS
            </span>
          </div>

          {/* Logs */}
          <div className="p-8 space-y-8">

            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: -30,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                className="border-l-2 border-cyan-500/20 pl-5"
              >

                <p className="text-green-400 text-sm mb-2">
                  root@cyborg-x &gt; access archive.log
                </p>

                <div className="flex flex-wrap gap-4 mb-2">
                  <span className="text-cyan-400">
                    [{log.date}]
                  </span>

                  <span className={log.color}>
                    {log.type}
                  </span>
                </div>

                <p className="text-gray-300">
                  {log.text}
                </p>

              </motion.div>
            ))}

            {/* Blinking Cursor */}
            <motion.div
              animate={{
                opacity: [1, 0, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
              className="
              text-green-400
              text-xl
              pt-4
              "
            >
              &gt; awaiting next mission...
            </motion.div>

          </div>
        </div>

        {/* Bottom Status */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{
            opacity: 1,
          }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="
          mt-10
          border
          border-cyan-500/20
          rounded-2xl
          p-6
          bg-black/30
          "
        >
          <div className="flex justify-between flex-wrap gap-4">

            <div>
              <p className="text-gray-400">
                Archive Status
              </p>
              <p className="text-green-400 text-2xl">
                ONLINE
              </p>
            </div>

            <div>
              <p className="text-gray-400">
                Security Level
              </p>
              <p className="text-red-400 text-2xl">
                CLASSIFIED
              </p>
            </div>

            <div>
              <p className="text-gray-400">
                Records Loaded
              </p>
              <p className="text-cyan-400 text-2xl">
                06
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}