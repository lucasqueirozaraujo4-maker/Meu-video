import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, SAFE} from '../theme';

export const Final = ({texto}: {texto: string}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const barra = spring({frame, fps, config: {damping: 200}, durationInFrames: 30});
  const fade = interpolate(frame, [15, 35], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.coral,
        justifyContent: 'center',
        padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
      }}
    >
      <div style={{height: 20, width: 560 * barra, background: colors.ink, marginBottom: 64}} />
      <h2 style={{fontSize: 140, fontWeight: 800, color: colors.ink, margin: 0, lineHeight: 1.05, opacity: fade}}>
        {texto}
      </h2>
    </AbsoluteFill>
  );
};
