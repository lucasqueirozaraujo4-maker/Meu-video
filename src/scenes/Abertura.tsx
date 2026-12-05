import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, SAFE} from '../theme';

export const Abertura = ({titulo, subtitulo}: {titulo: string; subtitulo: string}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const palavras = titulo.split(' ');

  const circulo = spring({frame, fps, config: {damping: 200}, durationInFrames: 40});
  const saida = interpolate(frame, [85, 100], [1, 0], {extrapolateLeft: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
        opacity: saida,
      }}
    >
      <div
        style={{
          position: 'absolute',
          right: -300,
          top: -200,
          width: 1100,
          height: 1100,
          borderRadius: '50%',
          background: colors.cobalt,
          transform: `scale(${circulo})`,
        }}
      />
      <div style={{display: 'flex', flexDirection: 'column', position: 'relative'}}>
        {palavras.map((p, i) => {
          const s = spring({frame: frame - 10 - i * 8, fps, config: {damping: 14}});
          return (
            <span
              key={i}
              style={{
                fontSize: 230,
                fontWeight: 800,
                lineHeight: 1,
                color: colors.lilac,
                transform: `translateY(${(1 - s) * 140}px)`,
                opacity: s,
              }}
            >
              {p}
            </span>
          );
        })}
      </div>
      <p
        style={{
          position: 'relative',
          marginTop: 56,
          fontSize: 68,
          fontWeight: 500,
          color: colors.mint,
          opacity: interpolate(frame, [50, 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        {subtitulo}
      </p>
    </AbsoluteFill>
  );
};
