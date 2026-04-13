import Link from "next/link";
import LogoImg from '../assets/logo.png'
import Image from "next/image";



const Navbar = () => {

    const links = <>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/">Timeline</Link></li>
        <li><Link href="/">Stats</Link></li>

    </>
    return (
        <div>
            <div className="flex justify-between bg-base-100 shadow-sm">
  <div className="">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost md:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl"><Image src={LogoImg} alt="logo" width={120} height={120}></Image></a>
  </div>
  <div className=" hidden md:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>
</div>
        </div>
    );
};

export default Navbar;