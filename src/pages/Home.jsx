import React from 'react'
import ApiConfig from '../apiConfig'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSection from '../components/HeroSection'
import FeaturedPosts from '../components/FeaturePost'
import Category from '../components/Category'
import TrendingNow from '../components/TrendingNow'
import RecentPosts from '../components/RecentPost'
import NewsletterSignup from '../components/Newsletter'


function Home() {
  return (
    <div>
        <Header />
        <HeroSection/>
        <Category/>
        <TrendingNow/>
        <FeaturedPosts/>
        <RecentPosts/>
        <NewsletterSignup/>
        <Footer/>
    </div>
  )
}

export default Home