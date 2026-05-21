import './styles/style.css';

import { initBurgerMenu } from './scripts/script.js';

import Header from './components/Header.js';
import Hero from './components/Hero.js';
import About from './components/About.js';
import Reeding from './components/Reeding.js';
import Services from './components/Services.js';
import Staircase from './components/Staircase.js';
import Clients from './components/Clients.js';
import Portfolio from './components/Portfolio.js';
import Products from './components/Products.js';
import Team from './components/Team.js';
import Cta from './components/Cta.js';
import Footer from './components/Footer.js';

document.querySelector('#app').innerHTML = `
  ${Header()}
  ${Hero()}
  ${About()}
  ${Reeding()}
  ${Services()}
  ${Staircase()}
  ${Clients()}
  ${Portfolio()}
  ${Products()}
  ${Team()}
  ${Cta()}
  ${Footer()}
`;

initBurgerMenu();
