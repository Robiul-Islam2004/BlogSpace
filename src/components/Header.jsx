import HeaderLogo from "./Header/HeaderLogo"
import Navber from "./Header/Navber"
import HeaderButton from "./Header/HeaderButton"

const Header = ({searchByInpur, setSBInpur}) => {
  // const navItems = [
  //   { name: "Home", to: "/" },
  //   { name: "About", to: "/about" },
  //   { name: "Blog", to: "/blog" },
  //   { name: "Contact", to: "/contact" },
  // ]

  return (
    <header className="bg-background/95 backdrop-blur-md border-b border-border/50 sticky top-0 z-50 shadow-sm">
      <div className="container">
        <div className="flex justify-between items-center h-16">
          <HeaderLogo/>
          <Navber/>
          <HeaderButton searchByInpur={searchByInpur} setSBInpur={setSBInpur}/>
        </div>
      </div>
    </header>
  )
}

export default Header
