import {Composition} from 'remotion';
import {MeuVideo, MeuVideoProps} from './MeuVideo';
import {FPS, HEIGHT, WIDTH} from './theme';

const defaultProps: MeuVideoProps = {
  titulo: 'Ideias em movimento',
  subtitulo: 'Vídeos criados com código',
  itens: [
    {numero: 3, rotulo: 'cenas'},
    {numero: 30, rotulo: 'quadros por segundo'},
    {numero: 100, rotulo: '% React'},
  ],
  chamada: 'Edite o código e veja tudo mudar.',
};

export const Root = () => (
  <Composition
    id="MeuVideo"
    component={MeuVideo}
    durationInFrames={300}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
    defaultProps={defaultProps}
  />
);
