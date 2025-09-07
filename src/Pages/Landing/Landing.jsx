import React from 'react'
import Header from '../../Components/Header/Header'
import Hero from '../../Components/Hero/Hero'
import Product from "../../Components/product/Product"
import { Container } from './Landingstle'

const Landing = () => {
  return (
    <div>
        <Container>
        <Header />
        <Hero />
        <Product />
        </Container>
    </div>
  )
}

export default Landing
