import orionLogo from '../assets/orionLogo.svg'
import sabespLogo from '../assets/sabespLogo.svg'
import sondoLogo from '../assets/sondoLogo.svg'

const NavBar = () => {
  return (
    <div className="h-full w-full flex items-center justify-start gap-6 pl-6 pt-4">
        <img src={sabespLogo} alt="Sabesp Logo" className="h-[70%]" />
        <img src={sondoLogo} alt="Sondo Logo" className="h-[70%]" />
        <img src={orionLogo} alt="Orion Logo" className="h-[70%]" /> 
    </div>
  )
}

export default NavBar