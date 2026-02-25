import React, {useMemo} from 'react';
import {
  Canvas,
  Circle,
  Group,
  LinearGradient,
  Path,
  Rect,
  Skia,
  vec,
} from '@shopify/react-native-skia';

import {CalmModeId, Decor, FeedingParticle, Fish, Plant} from '../../types/domain';
import {biomePalette} from '../../theme';
import {LightPhase} from '../../utils/timeCycle';

interface TankCanvasProps {
  width: number;
  height: number;
  phase: LightPhase;
  biome: keyof typeof biomePalette;
  activeMode: CalmModeId | null;
  nightOverride: boolean;
  zoomScale: number;
  currentForce: number;
  motionScale: number;
  fish: Fish[];
  plants: Plant[];
  decor: Decor[];
  feedingParticles: FeedingParticle[];
  reduceMotion: boolean;
}

const phasePalette = (phase: LightPhase, nightOverride: boolean) => {
  if (nightOverride || phase === 'night') {
    return {
      top: '#0D1F35',
      bottom: '#1A2E4A',
      caustic: 'rgba(130, 170, 230, 0.16)',
      fishOpacity: 0.72,
    };
  }

  if (phase === 'dawn') {
    return {
      top: '#FFAD73',
      bottom: '#FF8C42',
      caustic: 'rgba(255, 220, 170, 0.14)',
      fishOpacity: 0.95,
    };
  }

  if (phase === 'dusk') {
    return {
      top: '#C87941',
      bottom: '#6F4A35',
      caustic: 'rgba(255, 170, 120, 0.14)',
      fishOpacity: 0.84,
    };
  }

  return {
    top: '#95C8E8',
    bottom: '#1A5276',
    caustic: 'rgba(255, 255, 255, 0.12)',
    fishOpacity: 1,
  };
};

export const TankCanvas = ({
  width,
  height,
  phase,
  biome,
  activeMode,
  nightOverride,
  zoomScale,
  currentForce,
  motionScale,
  fish,
  plants,
  decor,
  feedingParticles,
  reduceMotion,
}: TankCanvasProps) => {
  const t = Date.now() / 1000;
  const palette = phasePalette(phase, nightOverride || activeMode === 'nightWatch');
  const biomeTint = biomePalette[biome].waterTint;

  const substrateTop = height * 0.78;

  const fishOpacity = useMemo(() => {
    if (activeMode === 'plantSway') {
      return 0.32;
    }
    if (activeMode === 'bubbles') {
      return 0.6;
    }
    return palette.fishOpacity;
  }, [activeMode, palette.fishOpacity]);

  const cameraOffsetY = activeMode === 'plantSway' ? height * 0.18 : 0;
  const cameraOffsetX =
    activeMode === 'bubbles'
      ? Math.sin(t * 0.9) * 18
      : activeMode === 'schooling'
        ? Math.sin(t * 0.7) * 12
        : 0;

  const cameraScale = activeMode === 'nightWatch' ? 1.02 : 1;

  return (
    <Canvas style={{width, height}}>
      <Group
        transform={[
          {translateX: cameraOffsetX + currentForce * 8},
          {translateY: cameraOffsetY},
          {scale: cameraScale * zoomScale},
        ]}>
        <Rect x={0} y={0} width={width} height={height}>
          <LinearGradient
            start={vec(width * 0.5, 0)}
            end={vec(width * 0.5, height)}
            colors={[palette.top, palette.bottom]}
          />
        </Rect>

        <Rect x={0} y={0} width={width} height={height} color={biomeTint} opacity={0.7} />

        <Rect x={0} y={substrateTop} width={width} height={height * 0.25} color={'#5B4636'} opacity={0.65} />
        <Rect
          x={0}
          y={substrateTop + 8}
          width={width}
          height={height * 0.25}
          color={'#2E251D'}
          opacity={0.35}
        />

        {decor.map((item, index) => {
          const x = item.positionX * width;
          const y = item.positionY * height;
          const size = 26 * item.scale;
          return (
            <Group key={item.id}>
              <Circle
                cx={x}
                cy={y + 6}
                r={size * 0.66}
                color={'rgba(0,0,0,0.25)'}
              />
              <Circle
                cx={x}
                cy={y}
                r={size * 0.55}
                color={index % 2 === 0 ? '#6C5746' : '#8A7A63'}
              />
            </Group>
          );
        })}

        {plants.map((plant, index) => {
          const rootX = plant.positionX * width;
          const rootY = plant.positionY * height;
          const h = height * 0.28 * plant.scale;
          const swayMultiplier = activeMode === 'plantSway' ? 1.8 : 1;
          const sway =
            (Math.sin(t * (0.9 + index * 0.22) + index) *
              9 *
              swayMultiplier *
              motionScale +
              currentForce * 14) *
            (reduceMotion ? 0.2 : 1);

          const path = Skia.Path.Make();
          path.moveTo(rootX, rootY);
          path.quadTo(rootX + sway * 0.5, rootY - h * 0.55, rootX + sway, rootY - h);

          return (
            <Path
              key={plant.id}
              path={path}
              style="stroke"
              strokeWidth={4 * plant.scale}
              color={index % 2 === 0 ? '#5BA06D' : '#3D7F4F'}
            />
          );
        })}

        {feedingParticles.map(particle => (
          <Circle
            key={particle.id}
            cx={particle.x * width}
            cy={particle.y * height}
            r={2.3}
            color={'#F1C77E'}
          />
        ))}

        {fish.map((item, index) => {
          const x = item.positionX * width;
          const y = item.positionY * height;
          const base = item.speciesId.includes('shrimp') ? 5 : 8;
          const scale =
            item.behaviorState === 'FEEDING'
              ? 1.1
              : item.behaviorState === 'RESTING'
                ? 0.95
                : 1;

          return (
            <Group key={item.id}>
              <Circle
                cx={x}
                cy={y}
                r={base * scale}
                color={index % 2 === 0 ? '#9AD8FF' : '#F3906B'}
                opacity={fishOpacity}
              />
              <Circle
                cx={x + base * 0.7}
                cy={y - 1}
                r={base * 0.32}
                color={'rgba(255,255,255,0.45)'}
                opacity={fishOpacity}
              />
              <Circle
                cx={x - base * 0.28}
                cy={y - base * 0.15}
                r={1.2}
                color={'#131929'}
                opacity={fishOpacity}
              />
            </Group>
          );
        })}

        {Array.from({length: 6}).map((_, index) => {
          const phaseShift = (index + 1) * 0.5;
          const cx =
            ((Math.sin(t * 0.9 + phaseShift) + 1) * 0.5 * width + index * 34) % width;
          const cy = ((Math.cos(t * 0.7 + phaseShift) + 1) * 0.5 * height * 0.78) + 18;
          const radius = 42 + (index % 3) * 14;
          const pulse = reduceMotion ? 1 : 0.65 + Math.sin(t * 1.2 + index) * 0.18;

          return (
            <Circle
              key={`caustic_${index}`}
              cx={cx}
              cy={cy}
              r={radius}
              color={palette.caustic}
              opacity={Math.max(0.03, pulse * 0.2 * motionScale)}
            />
          );
        })}

        {activeMode === 'bubbles'
          ? Array.from({length: 20}).map((_, index) => {
              const progress = ((t * (0.15 + index * 0.02) + index * 0.13) % 1 + 1) % 1;
              const x = ((index * 39 + Math.sin(t + index) * 30 + width) % width) + 4;
              const y = height - progress * height * 0.88;
              const r = 3 + (index % 5);
              return (
                <Circle
                  key={`bubble_${index}`}
                  cx={x}
                  cy={y}
                  r={r}
                  color={'rgba(255,255,255,0.3)'}
                />
              );
            })
          : null}

        <Rect x={0} y={0} width={width} height={height * 0.13}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(0, height * 0.13)}
            colors={['rgba(255,255,255,0.22)', 'rgba(255,255,255,0)']}
          />
        </Rect>

        <Rect x={0} y={0} width={16} height={height}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(16, 0)}
            colors={['rgba(255,255,255,0.15)', 'rgba(255,255,255,0)']}
          />
        </Rect>

        <Rect x={width - 16} y={0} width={16} height={height}>
          <LinearGradient
            start={vec(width - 16, 0)}
            end={vec(width, 0)}
            colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.15)']}
          />
        </Rect>
      </Group>
    </Canvas>
  );
};
