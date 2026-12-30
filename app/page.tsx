import {Header,Footer} from './components';
import { RefreshHome } from './refresh-experience';
import TeamFilm from "./TeamFilm";

export const metadata={alternates:{canonical:'/'}};
export default function Home(){return <><Header/><main id="main-content"><RefreshHome/><TeamFilm page="home" />
</main><Footer/></>;}
