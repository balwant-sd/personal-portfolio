import { lazy, Suspense } from 'react'

import { Navigate, Route, Routes } from 'react-router-dom'

import About from './components/About'
import Experience from './components/Experience'
import Home from './components/Home'
import Layout from './components/Layout'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Soundbar from './components/Soundbar'
// hidden personal page; loaded only when /learn is opened
const Learn = lazy(() => import('./components/Learn'))

import './App.scss'
import './mobile.scss'

function App() {
  return (
    <>
      <Soundbar />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="experience" element={<Experience />} />
          <Route path="projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route
            path="learn"
            element={
              <Suspense fallback={null}>
                <Learn />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
