import classes from './css/HeroTitle.module.css';

import { FooterCentered } from './components/footer';
import { HeaderMegaMenu } from './components/navbar';
import Hero from './components/mainHero'; 
import HomeParents from './components/HomeParents';

export default function Home() {
  return (
    <section style={{background:"white"}}>
      <HeaderMegaMenu />

      <main style={{ flex: 1 }}>
        <div className={classes.wrapper}>
          <Hero />
        </div>
        
        <div>
          <HomeParents />
        </div>
      </main>

      <FooterCentered />
      </section>
  );
}
