import Image from "next/image"
import Link from "next/link"

import SearchFilter from "./SearchFilter"
import UserNav from "./UserNav"
import AddPropertyButton from "./AddPropertyButton"

export const Navbar = () => {
  return (
    <nav className="w-full fixed top-0 left-0 py-4 border-b border-gray-200 bg-white z-10 shadow-sm">
      <div className="max-w-[1500px] mx-auto md:px-6">
        <div className="flex justify-between items-center">
          <Link href="/">
            <Image src="/logo2.png" height={30} width={100} alt="Logo" className="rounded-full" />
          </Link>

          <div className="flex space-x-6">
            <SearchFilter />
          </div>

          <div className="flex items-center space-x-6">
            <AddPropertyButton/>
            <UserNav/>
          </div>

        </div>
      </div>
    </nav>
  )
}
