import { motion } from "framer-motion";

export default function Dashboard() {
  const stats = [
    {
      label: "Neural Capacity",
      value: 95,
      color: "bg-cyan-400",
    },
    {
      label: "Intelligence",
      value: 88,
      color: "bg-purple-400",
    },
    {
      label: "Reflexes",
      value: 92,
      color: "bg-cyan-400",
    },
    {
      label: "Strength",
      value: 80,
      color: "bg-purple-400",
    },
  ];

  return (
    
 <section id="dashboard" className="scroll-mt-24 grid-bg min-h-screen relative overflow-hidden">

      {/* Glow */}
      <div
        className="
        absolute
        left-20
        top-20
        w-[350px]
        h-[350px]
        bg-cyan-500/5
        blur-[140px]
        rounded-full
        "
      />

      <div className="max-w-7xl mx-auto relative z-10 pd-32">

        {/* Heading */}

        <h2
          className="
          text-6xl
          lg:text-7xl
          text-cyan-400
          font-bold
          leading-none
          "
        >
          CYBORG
          <br />
          DASHBOARD
        </h2>

        <p className="text-gray-400 mt-6 max-w-xl">
          Monitor all neural systems, cybernetic enhancements,
          and biological integration levels in real time.
        </p>

        <div className="grid lg:grid-cols-2 gap-20 mt-20 items-center">

          {/* LEFT SIDE */}

          <div>

            {stats.map((stat, index) => (
              <div key={index} className="mb-8">

                <div className="flex justify-between mb-2">
                  <span className="text-xl">
                    {stat.label}
                  </span>

                  <span className="text-cyan-400">
                    {stat.value}%
                  </span>
                </div>

                <div className="h-4 bg-white/10 rounded-full overflow-hidden">

                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{
                      width: `${stat.value}%`,
                    }}
                    transition={{
                      duration: 1.2,
                    }}
                    viewport={{ once: true }}
                    className={`h-full ${stat.color}`}
                  />

                </div>

              </div>
            ))}

            {/* System Status */}
<div className="grid grid-cols-2 gap-4 mt-8">
            <div
              className="
              mt-12
              p-6
              rounded-3xl
              border
              border-cyan-500/20
              bg-black/30
              backdrop-blur-xl
              "
            >
              <h3 className="text-cyan-400 text-2xl mb-4">
                SYSTEM STATUS
              </h3>

              <div className="space-y-3">

                <div className="flex justify-between">
                  <span>Neural Core</span>
                  <span className="text-green-400">
                    ONLINE
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Cyber Vision</span>
                  <span className="text-green-400">
                    ACTIVE
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Threat Level</span>
                  <span className="text-cyan-400">
                    LOW
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Augmentation Sync</span>
                  <span className="text-purple-400">
                    98%
                  </span>
                </div>

              </div>

            </div>
            <div
  className="
  mt-8
  p-6
  rounded-3xl
  border
  border-purple-500/20
  bg-black/30
  backdrop-blur-xl
  "
>
  <h3 className="text-purple-400 text-2xl mb-4">
    LIVE TELEMETRY
  </h3>

  <div className="space-y-3">

    <div className="flex justify-between">
      <span>CPU Usage</span>
      <span className="text-cyan-400">78%</span>
    </div>

    <div className="flex justify-between">
      <span>Neural Load</span>
      <span className="text-purple-400">92%</span>
    </div>

    <div className="flex justify-between">
      <span>Power Draw</span>
      <span className="text-green-400">1.4 kW</span>
    </div>

    <div className="flex justify-between">
      <span>Core Temperature</span>
      <span className="text-red-400">41°C</span>
    </div>

  </div>
</div>
</div>

          </div>

          {/* RIGHT SIDE */}

          <div className="relative flex justify-center items-center">

            {/* Glow */}

            <div
              className="
              absolute
              w-[400px]
              h-[400px]
              rounded-full
              bg-cyan-500/10
              blur-[120px]
              "
            />

            {/* Outer Circle */}

            <motion.div
              animate={{
 rotate:360,
 scale:[1,1.03,1]
}}
transition={{
 rotate:{
   duration:25,
   repeat:Infinity,
   ease:"linear"
 },
 scale:{
   duration:3,
   repeat:Infinity
 }
}}
              className="
              w-[420px]
              h-[420px]
              rounded-full
              border
              border-cyan-400/30
              flex
              items-center
              justify-center
              "
            >

              {/* Middle Circle */}

              <div
                className="
                w-[300px]
                h-[300px]
                rounded-full
                border
                border-cyan-400/40
                flex
                items-center
                justify-center
                "
              >
<motion.div
  animate={{ rotate: 360 }}
  transition={{
    duration: 5,
    repeat: Infinity,
    ease: "linear",
  }}
  className="
  absolute
  w-[350px]
  h-[2px]
  bg-cyan-400
  origin-center
  "
/>
                {/* Center */}

                <div className="text-center">

                  <motion.p
                    animate={{
                      opacity: [1, 0.5, 1],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                    }}
                    className="
                    text-cyan-400
                    text-7xl drop-shadow-[0_0_25px_rgba(34,211,238,0.8)]
                    font-bold
                    "
                  >
                    96%
                  </motion.p>

                  <p className="text-gray-400 mt-2">
                    SYSTEM HEALTH
                  </p>

                  <div
                    className="
                    mt-6
                    text-green-400
                    tracking-widest
                    "
                  >
                    STATUS ONLINE
                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </div>

    </section>
  );
}