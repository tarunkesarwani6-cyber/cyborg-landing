export default function Navbar() {
  return (
    <nav
className="
fixed
top-0
left-0
w-full
z-50
backdrop-blur-md
bg-black/40
border-b
border-cyan-500/20
"
>  <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <h1 className="text-cyan-400 font-bold text-xl">
          CYBORG-X
        </h1>

        <nav
className="
flex
gap-4
sm:gap-6
md:gap-8
text-sm
sm:text-lg
md:text-xl
"
>

  <a
    href="#home"
    className="hover:text-cyan-400 transition-all"
  >
    Home
  </a>

  <a
    href="#scanner"
    className="hover:text-cyan-400 transition-all"
  >
    Scanner
  </a>

  <a
    href="#lab"
    className="hover:text-cyan-400 transition-all"
  >
    Lab
  </a>

  <a
    href="#dashboard"
    className="hover:text-cyan-400 transition-all"
  >
    Dashboard
  </a>

  <a
    href="#timeline"
    className="hover:text-cyan-400 transition-all"
  >
    Logs
  </a>

  <a
    href="#join"
    className="hover:text-cyan-400 transition-all"
  >
    Join
  </a>

</nav>
      </div>
    </nav>
  );
}