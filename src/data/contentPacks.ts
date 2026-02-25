import {BiomeId, BuildCatalogItem, BuildCategory} from '../types/domain';

interface PackAsset {
  id: string;
  category: BuildCategory;
  name: string;
  description: string;
  imageUrl: string;
  icon: string;
  simple: boolean;
  minScale: number;
  maxScale: number;
}

interface ContentPack {
  id: BiomeId;
  title: string;
  description: string;
  tint: string;
  assets: PackAsset[];
}

export const CONTENT_PACKS: ContentPack[] = [
  {
    id: 'amazon',
    title: 'Amazon River',
    description: 'Warm amber water with lush vegetation and driftwood.',
    tint: 'rgba(180, 120, 40, 0.15)',
    assets: [
      {
        id: 'fish-neon-tetra',
        category: 'fish',
        name: 'Neon Tetra',
        description: 'Iridescent schooler with blue-red stripe.',
        imageUrl: 'https://images.pexels.com/photos/4021782/pexels-photo-4021782.jpeg',
        icon: 'fish',
        simple: true,
        minScale: 0.8,
        maxScale: 1.2,
      },
      {
        id: 'fish-corydoras-catfish',
        category: 'fish',
        name: 'Corydoras Catfish',
        description: 'Bottom dweller that sifts substrate.',
        imageUrl: 'https://images.pexels.com/photos/6157048/pexels-photo-6157048.jpeg',
        icon: 'fish',
        simple: true,
        minScale: 0.75,
        maxScale: 1.4,
      },
      {
        id: 'fish-amano-shrimp',
        category: 'fish',
        name: 'Amano Shrimp',
        description: 'Transparent algae-cleaning shrimp.',
        imageUrl: 'https://images.pexels.com/photos/5490965/pexels-photo-5490965.jpeg',
        icon: 'fish',
        simple: true,
        minScale: 0.6,
        maxScale: 1.2,
      },
      {
        id: 'plant-amazon-sword',
        category: 'plants',
        name: 'Amazon Sword',
        description: 'Large broadleaf centerpiece plant.',
        imageUrl: 'https://images.pexels.com/photos/4021786/pexels-photo-4021786.jpeg',
        icon: 'leaf',
        simple: true,
        minScale: 0.8,
        maxScale: 1.4,
      },
      {
        id: 'plant-vallisneria',
        category: 'plants',
        name: 'Vallisneria',
        description: 'Tall ribbons swaying in current.',
        imageUrl: 'https://images.pexels.com/photos/10519036/pexels-photo-10519036.jpeg',
        icon: 'leaf',
        simple: true,
        minScale: 0.8,
        maxScale: 1.5,
      },
      {
        id: 'hardscape-amazon-driftwood',
        category: 'hardscape',
        name: 'Amazon Driftwood',
        description: 'Dark branching wood with tannin tone.',
        imageUrl: 'https://images.pexels.com/photos/7048118/pexels-photo-7048118.jpeg',
        icon: 'pine-tree',
        simple: true,
        minScale: 0.8,
        maxScale: 1.2,
      },
      {
        id: 'substrate-leaf-litter',
        category: 'substrate',
        name: 'Leaf Litter',
        description: 'Dried leaves over dark soil texture.',
        imageUrl: 'https://images.pexels.com/photos/5988341/pexels-photo-5988341.jpeg',
        icon: 'texture-box',
        simple: true,
        minScale: 1,
        maxScale: 1,
      },
      {
        id: 'background-amazon-riverbank',
        category: 'background',
        name: 'Amazon Riverbank',
        description: 'Dense green riverbank backdrop.',
        imageUrl: 'https://images.pexels.com/photos/28769443/pexels-photo-28769443.jpeg',
        icon: 'image',
        simple: true,
        minScale: 1,
        maxScale: 1,
      },
    ],
  },
  {
    id: 'iwagumi',
    title: 'Iwagumi Zen',
    description: 'Minimal stones, white sand, tight ember school.',
    tint: 'rgba(200,220,240,0.08)',
    assets: [
      {
        id: 'fish-ember-tetra',
        category: 'fish',
        name: 'Ember Tetra',
        description: 'Tiny copper school fish.',
        imageUrl: 'https://images.pexels.com/photos/9463291/pexels-photo-9463291.jpeg',
        icon: 'fish',
        simple: true,
        minScale: 0.7,
        maxScale: 1.1,
      },
      {
        id: 'plant-dwarf-hairgrass',
        category: 'plants',
        name: 'Dwarf Hairgrass',
        description: 'Dense foreground carpet.',
        imageUrl: 'https://images.pexels.com/photos/7348516/pexels-photo-7348516.jpeg',
        icon: 'leaf',
        simple: true,
        minScale: 0.9,
        maxScale: 1.2,
      },
      {
        id: 'hardscape-seiryu-stone',
        category: 'hardscape',
        name: 'Seiryu Stone',
        description: 'Blue-gray sculptural limestone.',
        imageUrl: 'https://images.pexels.com/photos/6829412/pexels-photo-6829412.jpeg',
        icon: 'diamond-stone',
        simple: true,
        minScale: 0.8,
        maxScale: 1.2,
      },
      {
        id: 'substrate-white-sand',
        category: 'substrate',
        name: 'White Aqua Sand',
        description: 'Fine bright reflective substrate.',
        imageUrl: 'https://images.pexels.com/photos/31329378/pexels-photo-31329378.jpeg',
        icon: 'texture-box',
        simple: true,
        minScale: 1,
        maxScale: 1,
      },
    ],
  },
  {
    id: 'shrimpGarden',
    title: 'Shrimp Garden',
    description: 'Nano shrimp habitat with dense moss.',
    tint: 'rgba(120,180,80,0.10)',
    assets: [
      {
        id: 'fish-cherry-shrimp',
        category: 'fish',
        name: 'Cherry Shrimp',
        description: 'Vivid red freshwater shrimp colony.',
        imageUrl: 'https://images.pexels.com/photos/8127394/pexels-photo-8127394.jpeg',
        icon: 'fish',
        simple: true,
        minScale: 0.7,
        maxScale: 1.3,
      },
      {
        id: 'fish-crystal-red-shrimp',
        category: 'fish',
        name: 'Crystal Red Shrimp',
        description: 'Red-white banded shrimp.',
        imageUrl: 'https://images.pexels.com/photos/325044/pexels-photo-325044.jpeg',
        icon: 'fish',
        simple: false,
        minScale: 0.7,
        maxScale: 1.3,
      },
      {
        id: 'plant-java-moss',
        category: 'plants',
        name: 'Java Moss',
        description: 'Dense bright green moss mats.',
        imageUrl: 'https://images.pexels.com/photos/5491003/pexels-photo-5491003.jpeg',
        icon: 'leaf',
        simple: true,
        minScale: 0.7,
        maxScale: 1.3,
      },
      {
        id: 'plant-flame-moss',
        category: 'plants',
        name: 'Flame Moss',
        description: 'Upright twisted moss growth.',
        imageUrl: 'https://images.pexels.com/photos/12998785/pexels-photo-12998785.jpeg',
        icon: 'leaf',
        simple: false,
        minScale: 0.7,
        maxScale: 1.2,
      },
      {
        id: 'hardscape-mini-driftwood',
        category: 'hardscape',
        name: 'Mini Driftwood',
        description: 'Compact branching wood structures.',
        imageUrl: 'https://images.pexels.com/photos/7291048/pexels-photo-7291048.jpeg',
        icon: 'pine-tree',
        simple: true,
        minScale: 0.7,
        maxScale: 1.3,
      },
    ],
  },
  {
    id: 'goldfishPond',
    title: 'Goldfish Pond',
    description: 'Warm classic goldfish aesthetic.',
    tint: 'rgba(255,200,100,0.12)',
    assets: [
      {
        id: 'fish-fantail-goldfish',
        category: 'fish',
        name: 'Fantail Goldfish',
        description: 'Graceful split-tail swimmer.',
        imageUrl: 'https://images.pexels.com/photos/3354847/pexels-photo-3354847.jpeg',
        icon: 'fish',
        simple: true,
        minScale: 0.9,
        maxScale: 1.4,
      },
      {
        id: 'fish-ryukin-goldfish',
        category: 'fish',
        name: 'Ryukin Goldfish',
        description: 'Rounded body with flowing tail.',
        imageUrl: 'https://images.pexels.com/photos/30427233/pexels-photo-30427233.jpeg',
        icon: 'fish',
        simple: false,
        minScale: 0.9,
        maxScale: 1.4,
      },
      {
        id: 'plant-water-lily',
        category: 'plants',
        name: 'Water Lily',
        description: 'Floating pad style centerpiece.',
        imageUrl: 'https://images.pexels.com/photos/2053815/pexels-photo-2053815.jpeg',
        icon: 'leaf',
        simple: true,
        minScale: 0.9,
        maxScale: 1.2,
      },
      {
        id: 'hardscape-river-pebbles',
        category: 'hardscape',
        name: 'River Pebbles',
        description: 'Rounded smooth mixed stones.',
        imageUrl: 'https://images.pexels.com/photos/8970615/pexels-photo-8970615.jpeg',
        icon: 'diamond-stone',
        simple: true,
        minScale: 0.9,
        maxScale: 1.3,
      },
      {
        id: 'substrate-natural-gravel',
        category: 'substrate',
        name: 'Natural Gravel',
        description: 'Mixed brown-gray substrate bed.',
        imageUrl: 'https://images.pexels.com/photos/8291034/pexels-photo-8291034.jpeg',
        icon: 'texture-box',
        simple: true,
        minScale: 1,
        maxScale: 1,
      },
    ],
  },
  {
    id: 'mountainStream',
    title: 'Mountain Stream',
    description: 'Cool water, smooth stones, active fish.',
    tint: 'rgba(100,160,200,0.15)',
    assets: [
      {
        id: 'fish-white-cloud-minnow',
        category: 'fish',
        name: 'White Cloud Minnow',
        description: 'Cold-water active schooler.',
        imageUrl: 'https://images.pexels.com/photos/4729183/pexels-photo-4729183.jpeg',
        icon: 'fish',
        simple: true,
        minScale: 0.8,
        maxScale: 1.2,
      },
      {
        id: 'fish-hillstream-loach',
        category: 'fish',
        name: 'Hillstream Loach',
        description: 'Rock-clinging streamlined fish.',
        imageUrl: 'https://images.pexels.com/photos/7573628/pexels-photo-7573628.jpeg',
        icon: 'fish',
        simple: false,
        minScale: 0.8,
        maxScale: 1.2,
      },
      {
        id: 'plant-anubias-nana',
        category: 'plants',
        name: 'Anubias Nana',
        description: 'Dark broadleaf rock-attached plant.',
        imageUrl: 'https://images.pexels.com/photos/6829234/pexels-photo-6829234.jpeg',
        icon: 'leaf',
        simple: true,
        minScale: 0.8,
        maxScale: 1.3,
      },
      {
        id: 'hardscape-smooth-river-stones',
        category: 'hardscape',
        name: 'Smooth River Stones',
        description: 'Cool-toned rounded stream stones.',
        imageUrl: 'https://images.pexels.com/photos/20679357/pexels-photo-20679357.jpeg',
        icon: 'diamond-stone',
        simple: true,
        minScale: 0.8,
        maxScale: 1.2,
      },
      {
        id: 'background-mountain-stream',
        category: 'background',
        name: 'Mountain Stream',
        description: 'Blurred cool mountain stream.',
        imageUrl: 'https://images.pexels.com/photos/959533/pexels-photo-959533.jpeg',
        icon: 'image',
        simple: true,
        minScale: 1,
        maxScale: 1,
      },
    ],
  },
  {
    id: 'blackwater',
    title: 'Blackwater Botanicals',
    description: 'Deep amber tannin water and subdued lighting.',
    tint: 'rgba(160,100,30,0.25)',
    assets: [
      {
        id: 'fish-harlequin-rasbora',
        category: 'fish',
        name: 'Harlequin Rasbora',
        description: 'Copper-orange school fish.',
        imageUrl: 'https://images.pexels.com/photos/8291293/pexels-photo-8291293.jpeg',
        icon: 'fish',
        simple: true,
        minScale: 0.8,
        maxScale: 1.2,
      },
      {
        id: 'fish-sparkling-gourami',
        category: 'fish',
        name: 'Sparkling Gourami',
        description: 'Jewel-like labyrinth fish.',
        imageUrl: 'https://images.pexels.com/photos/12788238/pexels-photo-12788238.jpeg',
        icon: 'fish',
        simple: false,
        minScale: 0.8,
        maxScale: 1.2,
      },
      {
        id: 'plant-indian-almond-leaf',
        category: 'plants',
        name: 'Indian Almond Leaf',
        description: 'Leaf litter for blackwater look.',
        imageUrl: 'https://images.pexels.com/photos/7291823/pexels-photo-7291823.jpeg',
        icon: 'leaf',
        simple: true,
        minScale: 0.7,
        maxScale: 1.1,
      },
      {
        id: 'plant-cryptocoryne-wendtii',
        category: 'plants',
        name: 'Cryptocoryne Wendtii',
        description: 'Bronze wavy mid-ground plant.',
        imageUrl: 'https://images.pexels.com/photos/30823857/pexels-photo-30823857.jpeg',
        icon: 'leaf',
        simple: true,
        minScale: 0.8,
        maxScale: 1.2,
      },
      {
        id: 'substrate-dark-soil',
        category: 'substrate',
        name: 'Dark Soil',
        description: 'Near-black aquasoil bed.',
        imageUrl: 'https://images.pexels.com/photos/5491834/pexels-photo-5491834.jpeg',
        icon: 'texture-box',
        simple: true,
        minScale: 1,
        maxScale: 1,
      },
      {
        id: 'background-blackwater-depths',
        category: 'background',
        name: 'Blackwater Depths',
        description: 'Dark amber gradient atmosphere.',
        imageUrl: 'https://images.pexels.com/photos/3560168/pexels-photo-3560168.jpeg',
        icon: 'image',
        simple: true,
        minScale: 1,
        maxScale: 1,
      },
    ],
  },
];

export const buildCatalog: BuildCatalogItem[] = CONTENT_PACKS.flatMap(pack =>
  pack.assets.map(asset => ({
    id: asset.id,
    category: asset.category,
    name: asset.name,
    description: `${asset.description} (${pack.title})`,
    imageUrl: asset.imageUrl,
    icon: asset.icon,
    simple: asset.simple,
    minScale: asset.minScale,
    maxScale: asset.maxScale,
  })),
);

export const buildCategories: {id: BuildCategory; name: string; icon: string}[] = [
  {id: 'fish', name: 'Fish', icon: 'fish'},
  {id: 'plants', name: 'Plants', icon: 'leaf'},
  {id: 'hardscape', name: 'Hardscape', icon: 'diamond-stone'},
  {id: 'substrate', name: 'Substrate', icon: 'texture-box'},
  {id: 'background', name: 'Background', icon: 'image'},
  {id: 'decor', name: 'Decor', icon: 'toy-brick-marker'},
];

const catalogById = new Map(buildCatalog.map(item => [item.id, item]));
const packById = new Map(CONTENT_PACKS.map(pack => [pack.id, pack]));

export const getBuildAssetById = (id: string) => catalogById.get(id) ?? null;

export const getBuildAssetImageUrl = (id: string) =>
  getBuildAssetById(id)?.imageUrl ?? null;

export const getBiomePack = (biome: BiomeId) => packById.get(biome) ?? null;

export const getBiomeVisualAssetIds = (biome: BiomeId) => {
  const pack = getBiomePack(biome);
  if (!pack) {
    return {backgroundId: null, substrateId: null};
  }

  const background = pack.assets.find(asset => asset.category === 'background');
  const substrate = pack.assets.find(asset => asset.category === 'substrate');

  return {
    backgroundId: background?.id ?? null,
    substrateId: substrate?.id ?? null,
  };
};
