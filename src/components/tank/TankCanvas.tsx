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

interface FishVisualProfile {
  length: number;
  height: number;
  tail: number;
  fin: number;
  textureZoom: number;
  textureTint: string;
  accent: string;
  isShrimp: boolean;
  hasWhiskers: boolean;
}

const fishVisualProfile = (speciesId: string): FishVisualProfile => {
  const normalizedId = speciesId.toLowerCase();
  const defaultProfile: FishVisualProfile = {
    length: 14.2,
    height: 5.8,
    tail: 7.4,
    fin: 2.8,
    textureZoom: 1.9,
    textureTint: 'rgba(90, 172, 212, 0.24)',
    accent: 'rgba(255, 255, 255, 0.32)',
    isShrimp: false,
    hasWhiskers: false,
  };

  if (normalizedId.includes('shrimp')) {
    return {
      length: 10.8,
      height: 3.8,
      tail: 5.6,
      fin: 1.8,
      textureZoom: 2.1,
      textureTint: 'rgba(230, 160, 120, 0.28)',
      accent: 'rgba(255, 210, 170, 0.3)',
      isShrimp: true,
      hasWhiskers: false,
    };
  }

  if (normalizedId.includes('catfish') || normalizedId.includes('loach')) {
    return {
      length: 16.8,
      height: 6.2,
      tail: 8.2,
      fin: 2.6,
      textureZoom: 1.85,
      textureTint: 'rgba(188, 146, 102, 0.22)',
      accent: 'rgba(245, 224, 188, 0.28)',
      isShrimp: false,
      hasWhiskers: true,
    };
  }

  if (normalizedId.includes('goldfish')) {
    return {
      length: 18.5,
      height: 8.5,
      tail: 9.3,
      fin: 3.6,
      textureZoom: 1.75,
      textureTint: 'rgba(240, 141, 84, 0.2)',
      accent: 'rgba(255, 236, 214, 0.34)',
      isShrimp: false,
      hasWhiskers: false,
    };
  }

  if (normalizedId.includes('tetra') || normalizedId.includes('rasbora')) {
    return {
      length: 13.4,
      height: 5.5,
      tail: 6.6,
      fin: 2.5,
      textureZoom: 1.92,
      textureTint: 'rgba(69, 152, 215, 0.24)',
      accent: 'rgba(220, 241, 255, 0.3)',
      isShrimp: false,
      hasWhiskers: false,
    };
  }

  return defaultProfile;
};

const getOptimizedFishTextureUrl = (speciesId: string) => {
  const rawUrl = getBuildAssetImageUrl(speciesId);
  if (!rawUrl) {
    return undefined;
  }
  if (!rawUrl.includes('images.pexels.com')) {
    return rawUrl;
  }

  const queryPrefix = rawUrl.includes('?') ? '&' : '?';
  return `${rawUrl}${queryPrefix}auto=compress&cs=tinysrgb&w=320&h=200&fit=crop&dpr=1`;
};

interface FishSpriteProps {
  fish: Fish;
  index: number;
  width: number;
  height: number;
  now: number;
  opacity: number;
  motionScale: number;
  reduceMotion: boolean;
}

const FishSprite = ({
  fish,
  index,
  width,
  height,
  now,
  opacity,
  motionScale,
  reduceMotion,
}: FishSpriteProps) => {
  const textureUrl = useMemo(
    () => getOptimizedFishTextureUrl(fish.speciesId),
    [fish.speciesId],
  );
  const textureImage = useImage(textureUrl, () => null);
  const profile = fishVisualProfile(fish.speciesId);

  const behaviorScale =
    fish.behaviorState === 'FEEDING'
      ? 1.1
      : fish.behaviorState === 'RESTING'
        ? 0.94
        : fish.behaviorState === 'FLEEING'
          ? 1.04
          : 1;

  const bodyLength = profile.length * behaviorScale;
  const bodyHeight = profile.height * behaviorScale;
  const tailLength = profile.tail * behaviorScale;
  const finLength = profile.fin * behaviorScale;
  const finScale = clamp(finLength / 2.8, 0.72, 1.45);
  const speed = Math.max(0.0001, Math.hypot(fish.velocityX, fish.velocityY));
  const heading = Math.atan2(fish.velocityY || 0.0001, fish.velocityX || 0.0001);
  const x = fish.positionX * width;
  const y = fish.positionY * height;

  const swimFrequency = profile.isShrimp
    ? 8.6 + fish.personalityShy * 1.9
    : 4.6 + speed * 650 + fish.personalityShy * 1.2;
  const tailAmplitude = reduceMotion ? 0.06 : (0.16 + speed * 72) * motionScale;
  const tailSwing = Math.sin(now * swimFrequency + index * 1.41) * tailAmplitude;
  const bodyWave = reduceMotion
    ? 0
    : Math.sin(now * (swimFrequency * 0.44) + index * 0.73) * 0.16 * motionScale;
  const finFlutter = reduceMotion
    ? 0.03
    : Math.sin(now * (swimFrequency * 1.45) + index * 0.58) * 0.2 * motionScale;
  const bobY = reduceMotion
    ? 0
    : Math.sin(now * (profile.isShrimp ? 1.7 : 1.12) + index) *
      (profile.isShrimp ? 0.55 : 1.45) *
      motionScale;
  const textureDrift = reduceMotion
    ? 0
    : Math.sin(now * 0.88 + index * 0.83) * bodyLength * 0.08;

  const geometry = useMemo(() => {
    const bodyPath = Skia.Path.Make();
    bodyPath.moveTo(bodyLength * 0.62, 0);
    bodyPath.cubicTo(
      bodyLength * 0.24,
      -bodyHeight * 0.72,
      -bodyLength * 0.26,
      -bodyHeight * 0.62,
      -bodyLength * 0.56,
      -bodyHeight * 0.22,
    );
    bodyPath.quadTo(-bodyLength * 0.72, 0, -bodyLength * 0.56, bodyHeight * 0.22);
    bodyPath.cubicTo(
      -bodyLength * 0.26,
      bodyHeight * 0.62,
      bodyLength * 0.24,
      bodyHeight * 0.72,
      bodyLength * 0.62,
      0,
    );
    bodyPath.close();

    const tailPath = Skia.Path.Make();
    tailPath.moveTo(0, 0);
    tailPath.lineTo(-tailLength, -bodyHeight * 0.56);
    tailPath.lineTo(-tailLength * 0.92, bodyHeight * 0.56);
    tailPath.close();

    const dorsalPath = Skia.Path.Make();
    dorsalPath.moveTo(-bodyLength * 0.12, -bodyHeight * 0.45);
    dorsalPath.quadTo(
      bodyLength * 0.02,
      -bodyHeight * (0.72 + finScale * 0.28),
      bodyLength * 0.25,
      -bodyHeight * 0.35,
    );
    dorsalPath.close();

    const pectoralPath = Skia.Path.Make();
    pectoralPath.moveTo(bodyLength * 0.03, bodyHeight * 0.05);
    pectoralPath.quadTo(
      bodyLength * 0.24,
      bodyHeight * (0.18 + finScale * 0.16),
      bodyLength * 0.02,
      bodyHeight * (0.16 + finScale * 0.18),
    );
    pectoralPath.close();

    const highlightPath = Skia.Path.Make();
    highlightPath.moveTo(-bodyLength * 0.18, -bodyHeight * 0.28);
    highlightPath.quadTo(
      bodyLength * 0.18,
      -bodyHeight * 0.56,
      bodyLength * 0.4,
      -bodyHeight * 0.2,
    );
    highlightPath.quadTo(
      bodyLength * 0.14,
      -bodyHeight * 0.14,
      -bodyLength * 0.18,
      -bodyHeight * 0.28,
    );
    highlightPath.close();

    const gillPath = Skia.Path.Make();
    gillPath.moveTo(bodyLength * 0.18, -bodyHeight * 0.24);
    gillPath.quadTo(bodyLength * 0.07, 0, bodyLength * 0.18, bodyHeight * 0.24);

    const whiskerPath = Skia.Path.Make();
    whiskerPath.moveTo(bodyLength * 0.48, bodyHeight * 0.02);
    whiskerPath.quadTo(bodyLength * 0.72, bodyHeight * 0.24, bodyLength * 0.96, bodyHeight * 0.32);
    whiskerPath.moveTo(bodyLength * 0.48, -bodyHeight * 0.04);
    whiskerPath.quadTo(bodyLength * 0.72, -bodyHeight * 0.24, bodyLength * 0.96, -bodyHeight * 0.32);

    const segmentPaths = profile.isShrimp
      ? Array.from({length: 4}, (_, segmentIndex) => {
          const segmentPath = Skia.Path.Make();
          const segmentX = -bodyLength * 0.26 + segmentIndex * bodyLength * 0.17;
          segmentPath.moveTo(segmentX, -bodyHeight * 0.34);
          segmentPath.quadTo(segmentX - bodyLength * 0.04, 0, segmentX, bodyHeight * 0.34);
          return segmentPath;
        })
      : [];

    return {
      bodyPath,
      tailPath,
      dorsalPath,
      pectoralPath,
      highlightPath,
      gillPath,
      whiskerPath,
      segmentPaths,
    };
  }, [bodyHeight, bodyLength, finScale, profile.isShrimp, tailLength]);

  const textureWidth = bodyLength * profile.textureZoom;
  const textureHeight = bodyHeight * profile.textureZoom * 0.86;
  const textureX = -textureWidth * 0.52 + textureDrift;
  const textureY = -textureHeight * 0.52;

  return (
    <Group transform={[{translateX: x}, {translateY: y + bobY}, {rotate: heading + bodyWave * 0.26}]}>
      <RoundedRect
        x={-bodyLength * 0.64}
        y={bodyHeight * 0.14}
        width={bodyLength * 1.26}
        height={bodyHeight * 0.56}
        r={bodyHeight * 0.32}
        color={'rgba(0,0,0,0.24)'}
        opacity={opacity * 0.32}
      />

      <Group transform={[{translateX: -bodyLength * 0.54}, {rotate: tailSwing * 0.7}]}>
        <Group clip={geometry.tailPath}>
          {textureImage ? (
            <Image
              image={textureImage}
              x={-tailLength * 1.05 + textureDrift * 0.6}
              y={-bodyHeight * 0.72}
              width={tailLength * 1.7}
              height={bodyHeight * 1.45}
              fit="cover"
              opacity={opacity}
            />
          ) : (
            <Path path={geometry.tailPath} color={profile.textureTint} opacity={opacity} />
          )}
        </Group>
        <Path path={geometry.tailPath} color={'rgba(255,255,255,0.18)'} opacity={opacity * 0.36} />
        <Path path={geometry.tailPath} color={'rgba(0,0,0,0.2)'} opacity={opacity * 0.25} />
      </Group>

      <Group clip={geometry.bodyPath}>
        {textureImage ? (
          <Image
            image={textureImage}
            x={textureX}
            y={textureY}
            width={textureWidth}
            height={textureHeight}
            fit="cover"
            opacity={opacity}
          />
        ) : (
          <Path path={geometry.bodyPath} opacity={opacity}>
            <LinearGradient
              start={vec(bodyLength * 0.54, -bodyHeight * 0.2)}
              end={vec(-bodyLength * 0.58, bodyHeight * 0.28)}
              colors={[profile.accent, profile.textureTint]}
            />
          </Path>
        )}
      </Group>

      <Path path={geometry.bodyPath} color={profile.textureTint} opacity={opacity * 0.42} />
      <Path path={geometry.bodyPath} opacity={opacity * 0.32}>
        <LinearGradient
          start={vec(-bodyLength * 0.58, bodyHeight * 0.6)}
          end={vec(bodyLength * 0.58, -bodyHeight * 0.52)}
          colors={['rgba(0,0,0,0.32)', 'rgba(255,255,255,0.04)']}
        />
      </Path>

      {!profile.isShrimp ? (
        <>
          <Group
            transform={[
              {translateX: bodyLength * 0.04},
              {translateY: -bodyHeight * 0.45},
              {rotate: finFlutter * 0.22},
              {translateX: -bodyLength * 0.04},
              {translateY: bodyHeight * 0.45},
            ]}>
            <Path path={geometry.dorsalPath} color={'rgba(255,255,255,0.24)'} opacity={opacity * 0.82} />
          </Group>
          <Group
            transform={[
              {translateX: bodyLength * 0.03},
              {translateY: bodyHeight * 0.09},
              {rotate: -finFlutter * 0.46},
              {translateX: -bodyLength * 0.03},
              {translateY: -bodyHeight * 0.09},
            ]}>
            <Path path={geometry.pectoralPath} color={'rgba(255,255,255,0.22)'} opacity={opacity * 0.75} />
          </Group>
        </>
      ) : null}

      {geometry.segmentPaths.map((segmentPath, segmentIndex) => (
        <Path
          key={`${fish.id}_segment_${segmentIndex}`}
          path={segmentPath}
          style="stroke"
          strokeWidth={Math.max(0.7, bodyHeight * 0.08)}
          color={'rgba(255, 224, 200, 0.24)'}
          opacity={opacity * 0.82}
        />
      ))}

      {profile.hasWhiskers ? (
        <Group
          transform={[
            {translateX: bodyLength * 0.5},
            {translateY: 0},
            {rotate: finFlutter * 0.14},
            {translateX: -bodyLength * 0.5},
            {translateY: 0},
          ]}>
          <Path
            path={geometry.whiskerPath}
            style="stroke"
            strokeWidth={Math.max(0.65, bodyHeight * 0.06)}
            color={'rgba(235, 214, 170, 0.7)'}
            opacity={opacity * 0.72}
          />
        </Group>
      ) : null}

      <Path path={geometry.highlightPath} color={profile.accent} opacity={opacity * 0.62} />
      <Path
        path={geometry.gillPath}
        style="stroke"
        strokeWidth={Math.max(0.6, bodyHeight * 0.09)}
        color={'rgba(25, 38, 52, 0.3)'}
        opacity={opacity}
      />

      <Circle
        cx={bodyLength * 0.36}
        cy={-bodyHeight * 0.08}
        r={Math.max(1.3, bodyHeight * 0.19)}
        color={'#111A25'}
        opacity={opacity}
      />
      <Circle
        cx={bodyLength * 0.42}
        cy={-bodyHeight * 0.13}
        r={Math.max(0.8, bodyHeight * 0.09)}
        color={'rgba(255,255,255,0.82)'}
        opacity={opacity}
      />
    </Group>
  );
};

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

        {fish.map((item, index) => (
          <FishSprite
            key={item.id}
            fish={item}
            index={index}
            width={width}
            height={height}
            now={t}
            opacity={fishOpacity}
            motionScale={motionScale}
            reduceMotion={reduceMotion}
          />
        ))}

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
