
import { HeaderContainer,Headerleft,Headercenter,Headerright } from "./Headerstyle"
import { IoSearch } from "react-icons/io5";
import { FiShoppingCart } from "react-icons/fi";

const Header = () => {
  return (
    <HeaderContainer>
        <Headerleft>
        <h1 className='text'> COZA<span className='subtext'> STORE</span></h1> 
        </Headerleft>
   
        <Headercenter>
      <li>Home</li>
   <li>Shop</li>
  <li>Features</li>
   <li>Blog</li>
   <li>About</li>
  <li>Contact</li>

        </Headercenter>

        <Headerright>
  <nav><IoSearch className='font'/></nav>
  <nav><FiShoppingCart  className='font'/></nav>

        </Headerright>
    </HeaderContainer>

    
  )
}

export default Header
