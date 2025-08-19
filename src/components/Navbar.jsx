import { Link } from 'react-router-dom';
import NavbarLogo from '../assets/img/marvelLogo.png'
import lineLogo from '../assets/img/Line1.png'
import searchIcon from '../assets/img/searchIcon.png'
import userIcon from '../assets/img/user.png'
function Navbar() {
  return (
    <>
      <header>
        <nav className='flex justify-between items-center content-center p-5 flex-wrap gap-5'>
          <ul>
            <img src={NavbarLogo} alt="NavbarLogo" />
          </ul>

          <ul className='flex flex-wrap justify-between gap-5 text-lg'>
            <li className='text-red-600 font-bold'><Link to="/Home">Home</Link></li>
            <li className='font-bold text-white'>Co<Link to="/Comics">Comics</Link></li>
            <li className='font-bold text-white'>Ga<Link to="/Games">Games</Link></li>
            <li className=' text-white font-bold'>N<Link to="/News">News</Link></li>
          </ul>

          <ul className='flex justify-between items-center gap-7'>
            <div className='flex gap-5'>
              <img className='w-10 h-10' src={searchIcon} alt="" />
              <img className='w-1 h-10' src={lineLogo} alt="" />
            </div>
            <div>
              <img className='w-12 h-12' src={userIcon} alt="" />
            </div>
          </ul>
        </nav>
      </header>
    </>
  )
}

export default Navbar
