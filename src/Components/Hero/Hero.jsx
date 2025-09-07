import React from 'react'
import { HeroContainer, HeroLeft,HeroRight} from './HeroSyl'

const Hero = () => {
  return (
    <HeroContainer>
        <HeroLeft>
        
            <h1 className='men'> Mens Collection</h1>
            <p className='new'>New Arrivals On Sale</p>
            <button className='shop-btn'>Shop Now</button>
        </HeroLeft>
      <HeroRight>
     <img src="https://plus.unsplash.com/premium_photo-1727942419945-1908baae3c8e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWFsZSUyMG1vZGVsfGVufDB8fDB8fHww" alt="" className='model' />
     </HeroRight>
    </HeroContainer>
  )
}

export default Hero
