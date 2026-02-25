import React, {useMemo} from 'react';
import {
  Canvas,
  Circle,
  Group,
  Image,
  LinearGradient,
  Path,
  Rect,
  RoundedRect,
  Skia,
  useImage,
  vec,
} from '@shopify/react-native-skia';

import {getBuildAssetImageUrl} from '../../data/contentPacks';
import {CalmModeId, Decor, FeedingParticle, Fish, Plant} from '../../types/domain';
import {biomePalette} from '../../theme';
import {LightPhase} from '../../utils/timeCycle';

interface TankCanvasProps {
  width: number;
  height: number;
  phase: LightPhase;
  biome: keyof typeof biomePalette;
  backgroundAssetId: string;
  substrateAssetId: string;
  activeMode: CalmModeId | null;
  nightOverride: boolean;
  zoomScale: number;
  currentForce: number;
  motionScale: number;
  clarity: number;
  saturation: number;
  fish: Fish[];
  plants: Plant[];
  decor: Decor[];
  feedingParticles: FeedingParticle[];
  reduceMotion: boolean;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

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
  backgroundAssetId,
  substrateAssetId,
  activeMode,
  nightOverride,
  zoomScale,
  currentForce,
  motionScale,
  clarity,
  saturation,
  fish,
  plants,
  decor,
  feedingParticles,
  reduceMotion,
}: TankCanvasProps) => {
  const t = Date.now() / 1000;
  const palette = phasePalette(phase, nightOverride || activeMode === 'nightWatch');
  const biomeTint = biomePalette[biome].waterTint;
  const backgroundImage = useImage(
    getBuildAssetImageUrl(backgroundAssetId) ?? undefined,
    () => null,
  );
  const substrateImage = useImage(
    getBuildAssetImageUrl(substrateAssetId) ?? undefined,
    () => null,
  );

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
  const desaturationOverlay = clamp((1 - saturation / 100) * 0.7, 0, 0.4);
  const hazeOverlay = clamp((1 - clarity) * 0.6, 0.06, 0.45);
  const plantLayers = useMemo(
    () => plants.map((plant, index) => ({plant, index})),
    [plants],
  );
  const decorLayers = useMemo(
    () => decor.map((item, index) => ({item, index})),
    [decor],
  );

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

        {backgroundImage ? (
          <Image
            image={backgroundImage}
            x={0}
            y={0}
            width={width}
            height={height * 0.8}
            fit="cover"
            opacity={0.42}
          />
        ) : null}

        <Rect x={0} y={0} width={width} height={height} color={biomeTint} opacity={0.7} />

        {substrateImage ? (
          <Image
            image={substrateImage}
            x={0}
            y={substrateTop - 8}
            width={width}
            height={height * 0.28}
            fit="cover"
            opacity={0.75}
          />
        ) : null}
        <Rect x={0} y={substrateTop} width={width} height={height * 0.25} color={'#5B4636'} opacity={0.65} />
        <Rect
          x={0}
          y={substrateTop + 8}
          width={width}
          height={height * 0.25}
          color={'#2E251D'}
          opacity={0.35}
        />

        {decorLayers.map(({item, index}) => {
          const x = item.positionX * width;
          const y = item.positionY * height;
          const size = 26 * item.scale;
          const depthShadow = Math.min(0.3, 0.12 + item.scale * 0.1);
          return (
            <Group key={item.id}>
              <Circle
                cx={x}
                cy={y + 6}
                r={size * 0.66}
                color={`rgba(0,0,0,${depthShadow})`}
              />
              <RoundedRect
                x={x - size * 0.72}
                y={y - size * 0.44}
                width={size * 1.44}
                height={size * 0.88}
                r={size * 0.36}
                color={index % 2 === 0 ? '#6C5746' : '#8A7A63'}
              />
              <Circle cx={x - size * 0.17} cy={y - size * 0.09} r={size * 0.15} color={'rgba(255,255,255,0.2)'} />
            </Group>
          );
        })}

        {plantLayers.map(({plant, index}) => {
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
          path.quadTo(rootX + sway * 0.4, rootY - h * 0.52, rootX + sway, rootY - h);
          path.quadTo(rootX + sway * 0.6, rootY - h * 0.74, rootX + sway * 0.3, rootY - h * 0.36);

          return (
            <Group key={plant.id}>
              <Path
                path={path}
                style="stroke"
                strokeWidth={3.4 * plant.scale}
                color={index % 2 === 0 ? '#5BA06D' : '#3D7F4F'}
              />
              <Circle
                cx={rootX + sway * 0.76}
                cy={rootY - h * 0.78}
                r={2.2 * plant.scale}
                color={'rgba(182, 241, 171, 0.42)'}
              />
            </Group>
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
          const isShrimp = item.speciesId.includes('shrimp');
          const base = isShrimp ? 5 : 8;
          const scale =
            item.behaviorState === 'FEEDING'
              ? 1.1
              : item.behaviorState === 'RESTING'
                ? 0.95
                : 1;
          const bodyW = base * (isShrimp ? 2.3 : 3.4) * scale;
          const bodyH = base * (isShrimp ? 1.15 : 1.65) * scale;
          const heading = Math.atan2(item.velocityY || 0.0001, item.velocityX || 0.0001);
          const tailSwing = (reduceMotion ? 0.15 : Math.sin(t * 9 + index * 0.8) * 0.34) * scale;

          const tailPath = Skia.Path.Make();
          tailPath.moveTo(-bodyW * 0.52, 0);
          tailPath.lineTo(-bodyW * 0.96, -bodyH * (0.44 + tailSwing * 0.16));
          tailPath.lineTo(-bodyW * 0.92, bodyH * (0.44 - tailSwing * 0.16));
          tailPath.close();

          const dorsalPath = Skia.Path.Make();
          dorsalPath.moveTo(-bodyW * 0.08, -bodyH * 0.45);
          dorsalPath.quadTo(bodyW * 0.2, -bodyH * 0.86, bodyW * 0.42, -bodyH * 0.26);
          dorsalPath.close();

          return (
            <Group key={item.id} transform={[{translateX: x}, {translateY: y}, {rotate: heading}]}>
              <Path
                path={tailPath}
                color={index % 2 === 0 ? 'rgba(128,193,225,0.78)' : 'rgba(240,164,115,0.78)'}
                opacity={fishOpacity}
              />
              <RoundedRect
                x={-bodyW * 0.56}
                y={-bodyH * 0.5}
                width={bodyW * 1.08}
                height={bodyH}
                r={bodyH * 0.48}
                color={index % 2 === 0 ? '#84C9E9' : '#E08C63'}
                opacity={fishOpacity}
              />
              {!isShrimp ? <Path path={dorsalPath} color={'rgba(255,255,255,0.28)'} opacity={fishOpacity} /> : null}
              <RoundedRect
                x={-bodyW * 0.08}
                y={-bodyH * 0.48}
                width={bodyW * 0.56}
                height={bodyH * 0.25}
                r={bodyH * 0.14}
                color={'rgba(255,255,255,0.2)'}
                opacity={fishOpacity}
              />
              <Circle
                cx={bodyW * 0.31}
                cy={-bodyH * 0.06}
                r={Math.max(1.2, base * 0.13)}
                color={'#122031'}
                opacity={fishOpacity}
              />
              <Circle
                cx={bodyW * 0.39}
                cy={-bodyH * 0.12}
                r={Math.max(0.8, base * 0.08)}
                color={'rgba(255,255,255,0.78)'}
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
          const pulse = reduceMotion ? 0.7 : 0.65 + Math.sin(t * 1.2 + index) * 0.18;

          return (
            <Circle
              key={`caustic_${index}`}
              cx={cx}
              cy={cy}
              r={radius}
              color={palette.caustic}
              opacity={Math.max(0.02, pulse * 0.2 * motionScale)}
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

        <Rect x={0} y={0} width={width} height={height} color={'rgba(191,205,221,0.24)'} opacity={hazeOverlay} />
        {desaturationOverlay > 0 ? (
          <Rect
            x={0}
            y={0}
            width={width}
            height={height}
            color={'rgba(106, 118, 133, 1)'}
            opacity={desaturationOverlay}
          />
        ) : null}
      </Group>
    </Canvas>
  );
};
