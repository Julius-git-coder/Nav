import React from 'react'
import { GiDrinking,} from "react-icons/gi";
import { IoSettingsOutline } from "react-icons/io5";
import { ToastContainer,toast } from 'react-toastify';
const Navbar = () => {

  const show=()=>{
toast("Succefull open the settings bar!", {
  position: "top-center",
  style: {
    fontSize: "58px",
    minWidth: "900px",
    maxWidth: "1000px",
    padding: "30px 50px",
    borderRadius: "12px",
  },
});

  }

  return (
    <div className="shadow-lg max-w-[90rem] mx-auto p-2 flex justify-between text-2xl">
      <GiDrinking />
      <IoSettingsOutline onClick={show} />

    
      <ToastContainer className="p-[1rem]" />
    </div>
  );
}

export default Navbar
