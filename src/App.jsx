import "./App.css";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const App = () => {
  // boilerplate maan lo likha hi padega
  gsap.registerPlugin(useGSAP);
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#section-1",
        // start:"trigger viewport"
        start: "top top",
        markers: true,
        scrub: true,
        endTrigger: "#section-4",
        // end:"endTrigger viewport"
        end: "top top",
      },
    });

    // ye animations hum ne lageye mann lo do lagay toh pure animation ke timelinie ko block mein divide karke one by one chalenge
    tl.to('html',{
      backgroundColor:"#995555"
    })
    tl.to('html',{
      backgroundColor:"#559955"
    })
    tl.to('html',{
      backgroundColor:"#555599"
    })
  }, []);
  return (
    <>
      <section id="section-1">section 1</section>
      <section id="section-2">section 2</section>
      <section id="section-3">section 3</section>
      <section id="section-4">section 4</section>
    </>
  );
};

export default App;
