import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Scanner from "../components/Scanner";
import AugmentationLab from "../components/AugmentationLab";
import Dashboard from "../components/Dashboard";
import Timeline from "../components/Timeline";
import JoinProgram from "../components/JoinProgram";
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Scanner />
      <AugmentationLab />
      <Dashboard />
      <Timeline />
      <JoinProgram />
    </>
  );
}