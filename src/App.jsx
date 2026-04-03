import { useEffect, useRef, useState } from "react";
import Canvas from "./canvas.jsx";
import data from "./data";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function App() {
  let [show, setShow] = useState(false);
  const scrollRef = useRef(null);
  const headingRef = useRef(null);
  const growingspan = useRef(null);

  let first = Math.floor(Math.random() * 10);
  let second = Math.floor(Math.random() * 10);

  useGSAP(() => {
    const handleClick = (e) => {
      setShow(prev => {
        const newState = !prev;

        if (!newState) {
          // shrinking
          gsap.to(growingspan.current, {
            scale: 0,
            // duration: 1,
            ease: "power5.inOut",
          });

          gsap.to(scrollRef.current, {
            color: "#fd2c2a",
            duration: 1,
            ease: "power2.out",
          })
        } else {
          // position first
          gsap.set(growingspan.current, {
            top: e.clientY,
            left: e.clientX,
          });

          // growing
          gsap.to(growingspan.current, {
            scale: 1000,
            duration: 1.5,
            delay: 0.1,
            ease: "circ.inOut",
          });

          gsap.to(scrollRef.current, {
            color: "white",
            duration: 2,
            ease: "power2.out",
          })
        }

        return newState;
      });
    };

    const heading = headingRef.current;
    heading.addEventListener("click", handleClick);

    // cleanup (important)
    return () => heading.removeEventListener("click", handleClick);

  }, []);   // 👈 empty dependency = listener added only once


  useEffect(() => {
    const loco = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
    });

    return () => loco.destroy();
  },);

  return (<>
    <span ref={growingspan} className="growing h-5 w-5 rounded-full fixed top-[-20px] left-[-20px] bg-[#fd2c2a] "></span>
    <div
      ref={scrollRef}
      data-scroll-container
      className="bg-black z-[1] text-[#fd2c2a]"
    // style={{ color: show ? "white" : "#fd2c2a" }}

    >
      <div data-scroll-section className="relative min-h-screen w-full">

        {/* Canvas Parallax Layer */}
        {show && data[first].map((item, idx) => (
          <Canvas key={idx} details={item} />
        ))}

        {/* Text Layer */}
        <div className="relative z-20">

          <nav className="w-full p-8 flex justify-between">
            <div className="text-2xl font-normal">
              thirtysixstudios
            </div>
            <div className="flex gap-10">
              {["Home", "About", "Projects", "Contact"].map((link, i) => (
                <a key={i} className="text-lg hover:text-gray-300">
                  {link}
                </a>
              ))}
            </div>
          </nav>

          <div className="w-full px-[25%]">
            <div className="w-[44%]">
              <h3 className="text-[34px] tracking-tighter leading-none">
                At Thirtysixstudios, we build digital assets and immersive
                experiences for purposeful brands.
              </h3>

              <p className="text-[15px] mt-[30px] tracking-tighter w-[110%]">
                We're a boutique production studio focused on design,
                animation, and technology.
              </p>

              <p className="text-[15px] mt-[30px] tracking-tighter">
                Scroll
              </p>
            </div>
          </div>

          <div className="w-full mt-[170px]">
            <h1 ref={headingRef} className="text-[14.5rem] font-normal tracking-tight">
              Thirtysixstudios
            </h1>
          </div>

        </div>
      </div>

      {/* ================= ABOUT SECTION ================= */}
      <div data-scroll-section className="relative min-h-screen w-full">

        {/* Canvas Parallax Layer */}
        {show && data[second].map((item, idx) => (
          <Canvas key={idx} details={item} />
        ))}

        {/* Text Content */}
        <div className="h-full px-10 pt-10">
          <h1 className="text-6xl">About the brand</h1>

          <p className="text-xl leading-[1.8] w-[80%] my-7 font-light">
            We are a team of designers, developers, and strategists passionate
            about creating digital experiences that are both beautiful and
            functional.
          </p>

          <img
            className="h-[180vh] w-auto"
            src="https://directus.funkhaus.io/assets/b3b5697d-95a0-4af5-ba59-b1d423411b1c"
            alt=""
          />
        </div>
      </div>
    </div>
  </>);
}

export default App;
