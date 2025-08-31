import React, { useState } from "react";
import { FaBarsStaggered } from "react-icons/fa6";

const Header = () => {
 
  let [show ,setshow]=useState(false)
  const handleBtn=()=>{
    setshow(!show)
  }


    // let [show, setshow] = useState(false)
    // const handleBtn =()=>{
    //   setshow(!show)
    // }
  // const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
    <div className="ml-[100px] relative">

    <button onClick={handleBtn} className="text-2xl mt-4">{<FaBarsStaggered/>}</button>
    </div>
   {show && 
   <div className="bg-[#0c2e50] text-2xl transition rounded-[5px] ml-[100px] text-center  text-white w-[250px] flex justify-center absolute transition duration-300">
    <ul>
    <li className="border border-b-white w-[250px]">Home</li>
    <li className="border border-b-white w-[250px]">About</li>
    <li className="border border-b-white w-[250px]">Service</li>
    <li className="border border-b-white w-[250px]">Contact</li>
    <li className="border border-b-white w-[250px]">Blog</li>
   </ul>
   </div>
   }
    </>
  );
};

export default Header;



// <div className="">
//         <FaBarsStaggered />
//         </div>
