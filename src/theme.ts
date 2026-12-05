import {loadFont} from '@remotion/google-fonts/BricolageGrotesque';

export const {fontFamily} = loadFont('normal', {weights: ['500', '800']});

export const colors = {
  ink: '#0B1020',
  cobalt: '#2540FF',
  lilac: '#E4E1FF',
  coral: '#FF6B57',
  mint: '#9EF0CF',
};

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// Zonas seguras do TikTok: a interface cobre o topo, o rodapé e a lateral direita
export const SAFE = {top: 200, bottom: 400, left: 80, right: 160};
