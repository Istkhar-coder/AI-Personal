import React from "react";
import { Navbar } from "./component/NavBar";
import { useEffect } from "react";
const App = () => {
  //    useEffect(() => {
  //   localStorage.removeItem("token");
  // }, []);
  return (
    <div className="relative min-h-screen text-gray-900 overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute mt-[10vh] inset-0 w-full h-full object-cover"
      >
        <source src="https://cdn.prod.website-files.com/681afc3d8594bd00b7866ccd%2F681b032c0db34e3762f4fb28_aiuta-transcode.mp4" type="video/mp4" />
      </video>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center text-center  px-4">
          <h2 className="text-8xl absolute top-[40%] left-[5%]  font-semibold leading-tight">
            Your Virtual <br className="md:hidden" />{" "}
          </h2>
          <span className="font-light absolute top-[40%] right-[13%] text-5xl text-8xl font-semibold leading-tight">AI Stylist</span>
        </div>
      </div>
    </div>
  )
}
export default App;