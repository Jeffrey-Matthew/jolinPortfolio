import { Experience } from './Experience';
import { Projects } from './Projects';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Skills } from '../components/sections/Skills';
import { Contact } from '../components/sections/Contact';

export const Home = () => {
    return (
        <>
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Contact />
        </>
    );
};
