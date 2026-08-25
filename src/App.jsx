import gsap from 'gsap';
import { ScrollTrigger, SplitText } from "gsap/all";

import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Cocktails from "./components/Cocktails.jsx";
import DemoNotice from "./components/DemoNotice.jsx";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
 return (
	<main>
		<DemoNotice />
		<Navbar />
		<Hero />
		<Cocktails />
	</main>
 )
}

export default App
