import {AbsoluteFill, Sequence} from 'remotion';
import {Abertura} from './scenes/Abertura';
import {Numeros, Item} from './scenes/Numeros';
import {Final} from './scenes/Final';
import {colors, fontFamily} from './theme';

export type MeuVideoProps = {
  titulo: string;
  subtitulo: string;
  itens: Item[];
  chamada: string;
};

export const MeuVideo = ({titulo, subtitulo, itens, chamada}: MeuVideoProps) => (
  <AbsoluteFill style={{backgroundColor: colors.ink, fontFamily}}>
    <Sequence from={0} durationInFrames={100}>
      <Abertura titulo={titulo} subtitulo={subtitulo} />
    </Sequence>
    <Sequence from={100} durationInFrames={110}>
      <Numeros itens={itens} />
    </Sequence>
    <Sequence from={210} durationInFrames={90}>
      <Final texto={chamada} />
    </Sequence>
  </AbsoluteFill>
);
