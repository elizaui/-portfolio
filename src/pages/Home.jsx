import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import About from '../components/About'
import Education from '../components/Education'
import Projects from '../components/Projects'
import Contacts from '../components/Contacts'

const Home = () => {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1))
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    }
  }, [location])

  return (
    <div className="pt-20">
      <About />
      <Education />
      <Projects />
      <Contacts />
    </div>
  )
}

export default Home
