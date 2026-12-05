import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, SAFE} from '../theme';

export type Item = {numero: number; rotulo: string};

export const Numeros = ({itens}: {itens: Item[]}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const saida = interpolate(frame, [95, 110], [1, 0], {extrapolateLeft: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.lilac,
        justifyContent: 'space-evenly',
        padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
        opacity: saida,
      }}
    >
      {itens.map((item, i) => {
        const s = spring({frame: frame - i * 10, fps, config: {damping: 200}, durationInFrames: 45});
        const valor = Math.round(item.numero * s);
        const cor = [colors.cobalt, colors.coral, colors.ink][i % 3];
        return (
          <div key={i} style={{transform: `translateX(${(1 - s) * -160}px)`, opacity: s}}>
            <div style={{fontSize: 300, fontWeight: 800, color: cor, lineHeight: 1}}>{valor}</div>
            <div style={{fontSize: 64, fontWeight: 500, color: colors.ink, marginTop: 8}}>{item.rotulo}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
