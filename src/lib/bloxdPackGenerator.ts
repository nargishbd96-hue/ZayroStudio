import JSZip from 'jszip';

export interface FoodBarrelItem {
  name: string;
  prefix: string;
  color: string;
  isBread?: boolean;
  isPotato?: boolean;
}

export interface BaseVariant {
  file: string;
  name: string;
  color: string;
}

export interface BaseConfig {
  id: string;
  displayName: string;
  targetFile: string;
  isGlass?: boolean;
  isStrippedLog?: boolean;
  isLog?: boolean;
  variants: BaseVariant[];
}

export interface StandaloneBlock {
  name: string;
  file: string;
  category: 'workstations' | 'chests' | 'nature' | 'building' | 'utility';
}

export const FOOD_BARREL_ITEMS: FoodBarrelItem[] = [
  { name: 'Apple', prefix: 'apple_block', color: '#ef4444' },
  { name: 'Banana', prefix: 'banana_block', color: '#facc15' },
  { name: 'Beetroot', prefix: 'beetroot_block', color: '#be123c' },
  { name: 'Carrot', prefix: 'carrot_block', color: '#f97316' },
  { name: 'Cherry', prefix: 'cherry_block', color: '#fb7185' },
  { name: 'Chili Pepper', prefix: 'chili_pepper_block', color: '#dc2626' },
  { name: 'Coconut', prefix: 'coconut_block', color: '#a16207' },
  { name: 'Corn', prefix: 'corn_block', color: '#fde047' },
  { name: 'Mango', prefix: 'mango_block', color: '#fb923c' },
  { name: 'Pear', prefix: 'pear_block', color: '#84cc16' },
  { name: 'Plum', prefix: 'plum_block', color: '#a855f7' },
  { name: 'Bread', prefix: 'bread_block', color: '#f59e0b', isBread: true },
  { name: 'Potato', prefix: 'potato_block', color: '#ca8a04', isPotato: true },
];

export const BASE_CONFIGS: BaseConfig[] = [
  {
    id: 'planks',
    displayName: 'Wood Planks',
    targetFile: 'planks_maple.png',
    variants: [
      { file: 'planks_pine.png', name: 'Pine Planks', color: '#8c603e' },
      { file: 'planks_plum.png', name: 'Plum Planks', color: '#7a3e5c' },
      { file: 'planks_cedar.png', name: 'Cedar Planks', color: '#b84f33' },
      { file: 'planks_aspen.png', name: 'Aspen Planks', color: '#f3e7c4' },
      { file: 'planks_jungle.png', name: 'Jungle Planks', color: '#b37340' },
      { file: 'planks_palm.png', name: 'Palm Planks', color: '#e2b86e' },
      { file: 'planks_pear.png', name: 'Pear Planks', color: '#c8b965' },
      { file: 'planks_cherry.png', name: 'Cherry Planks', color: '#ff7081' },
      { file: 'planks_spectral.png', name: 'Spectral Planks', color: '#38bdf8' },
      { file: 'planks_mango.png', name: 'Mango Planks', color: '#ff8c33' },
      { file: 'planks_elm.png', name: 'Elm Planks', color: '#a16207' },
      { file: 'bamboo_planks.png', name: 'Bamboo Planks', color: '#84cc16' },
      { file: 'white_planks.png', name: 'White Planks', color: '#ffffff' },
      { file: 'light_gray_planks.png', name: 'Light Gray Planks', color: '#cbd5e1' },
      { file: 'gray_planks.png', name: 'Gray Planks', color: '#64748b' },
      { file: 'black_planks.png', name: 'Black Planks', color: '#1e293b' },
      { file: 'brown_planks.png', name: 'Brown Planks', color: '#854d0e' },
      { file: 'red_planks.png', name: 'Red Planks', color: '#ef4444' },
      { file: 'orange_planks.png', name: 'Orange Planks', color: '#f97316' },
      { file: 'yellow_planks.png', name: 'Yellow Planks', color: '#eab308' },
      { file: 'lime_planks.png', name: 'Lime Planks', color: '#84cc16' },
      { file: 'green_planks.png', name: 'Green Planks', color: '#22c55e' },
      { file: 'cyan_planks.png', name: 'Cyan Planks', color: '#06b6d4' },
      { file: 'light_blue_planks.png', name: 'Light Blue Planks', color: '#38bdf8' },
      { file: 'blue_planks.png', name: 'Blue Planks', color: '#3b82f6' },
      { file: 'purple_planks.png', name: 'Purple Planks', color: '#a855f7' },
      { file: 'magenta_planks.png', name: 'Magenta Planks', color: '#d946ef' },
      { file: 'pink_planks.png', name: 'Pink Planks', color: '#f472b6' },
    ],
  },
  {
    id: 'logs',
    displayName: 'Tree Logs (Bark Side)',
    targetFile: 'log_maple.png',
    isLog: true,
    variants: [
      { file: 'log_pine.png', name: 'Pine Log', color: '#784b2e' },
      { file: 'log_plum.png', name: 'Plum Log', color: '#6b334f' },
      { file: 'log_cedar.png', name: 'Cedar Log', color: '#a64124' },
      { file: 'log_aspen.png', name: 'Aspen Log', color: '#f1f5f9' },
      { file: 'log_jungle.png', name: 'Jungle Log', color: '#8d5328' },
      { file: 'log_palm.png', name: 'Palm Log', color: '#c49755' },
      { file: 'log_pear.png', name: 'Pear Log', color: '#9ca344' },
      { file: 'log_cherry.png', name: 'Cherry Log', color: '#f43f5e' },
      { file: 'log_spectral.png', name: 'Spectral Log', color: '#06b6d4' },
      { file: 'log_mango.png', name: 'Mango Log', color: '#ea580c' },
      { file: 'log_elm.png', name: 'Elm Log', color: '#713f12' },
    ],
  },
  {
    id: 'log_tops',
    displayName: 'Tree Log Tops (Cut Rings)',
    targetFile: 'log_maple_top.png',
    variants: [
      { file: 'log_pine_top.png', name: 'Pine Log Top', color: '#9a6c47' },
      { file: 'log_plum_top.png', name: 'Plum Log Top', color: '#884a6a' },
      { file: 'log_cedar_top.png', name: 'Cedar Log Top', color: '#ba583a' },
      { file: 'log_aspen_top.png', name: 'Aspen Log Top', color: '#f5edd6' },
      { file: 'log_jungle_top.png', name: 'Jungle Log Top', color: '#ab6b3a' },
      { file: 'log_palm_top.png', name: 'Palm Log Top', color: '#d8ad62' },
      { file: 'log_pear_top.png', name: 'Pear Log Top', color: '#b5ab58' },
      { file: 'log_cherry_top.png', name: 'Cherry Log Top', color: '#f66377' },
      { file: 'log_spectral_top.png', name: 'Spectral Log Top', color: '#38bdf8' },
      { file: 'log_mango_top.png', name: 'Mango Log Top', color: '#f5822a' },
      { file: 'log_elm_top.png', name: 'Elm Log Top', color: '#a16207' },
    ],
  },
  {
    id: 'stripped_logs',
    displayName: 'Stripped Logs (Side + Top)',
    targetFile: 'stripped_maple_log.png',
    isStrippedLog: true,
    variants: [
      { file: 'stripped_pine_log.png', name: 'Stripped Pine', color: '#9a6c47' },
      { file: 'stripped_plum_log.png', name: 'Stripped Plum', color: '#884a6a' },
      { file: 'stripped_cedar_log.png', name: 'Stripped Cedar', color: '#ba583a' },
      { file: 'stripped_aspen_log.png', name: 'Stripped Aspen', color: '#f5edd6' },
      { file: 'stripped_jungle_log.png', name: 'Stripped Jungle', color: '#ab6b3a' },
      { file: 'stripped_palm_log.png', name: 'Stripped Palm', color: '#d8ad62' },
      { file: 'stripped_pear_log.png', name: 'Stripped Pear', color: '#b5ab58' },
      { file: 'stripped_cherry_log.png', name: 'Stripped Cherry', color: '#f66377' },
      { file: 'stripped_spectral_log.png', name: 'Stripped Spectral', color: '#38bdf8' },
      { file: 'stripped_mango_log.png', name: 'Stripped Mango', color: '#f5822a' },
      { file: 'stripped_elm_log.png', name: 'Stripped Elm', color: '#a16207' },
    ],
  },
  {
    id: 'leaves',
    displayName: 'Leaves (Standard, Autumn, Fruity, Cone)',
    targetFile: 'leaves_maple.png',
    variants: [
      { file: 'leaves_pine.png', name: 'Pine Leaves', color: '#15803d' },
      { file: 'leaves_plum.png', name: 'Plum Leaves', color: '#4d7c0f' },
      { file: 'leaves_cedar.png', name: 'Cedar Leaves', color: '#166534' },
      { file: 'leaves_aspen.png', name: 'Aspen Leaves', color: '#84cc16' },
      { file: 'leaves_jungle.png', name: 'Jungle Leaves', color: '#16a34a' },
      { file: 'leaves_palm.png', name: 'Palm Leaves', color: '#65a30d' },
      { file: 'leaves_pear.png', name: 'Pear Leaves', color: '#84cc16' },
      { file: 'leaves_cherry.png', name: 'Cherry Leaves', color: '#f472b6' },
      { file: 'leaves_spectral.png', name: 'Spectral Leaves', color: '#2dd4bf' },
      { file: 'leaves_mango.png', name: 'Mango Leaves', color: '#4ade80' },
      { file: 'leaves_elm.png', name: 'Elm Leaves', color: '#22c55e' },
      { file: 'leaves_maple_autumn.png', name: 'Autumn Maple Leaves', color: '#f97316' },
      { file: 'leaves_aspen_autumn.png', name: 'Autumn Aspen Leaves', color: '#eab308' },
      { file: 'leaves_maple_fruity.png', name: 'Fruity Maple Leaves', color: '#ea580c' },
      { file: 'leaves_cherry_fruity.png', name: 'Fruity Cherry Leaves', color: '#f43f5e' },
      { file: 'leaves_elm_fruity.png', name: 'Fruity Elm Leaves', color: '#16a34a' },
      { file: 'leaves_mango_fruity.png', name: 'Fruity Mango Leaves', color: '#f97316' },
      { file: 'leaves_palm_fruity.png', name: 'Fruity Palm Leaves', color: '#84cc16' },
      { file: 'leaves_pear_fruity.png', name: 'Fruity Pear Leaves', color: '#a3e635' },
      { file: 'leaves_plum_fruity.png', name: 'Fruity Plum Leaves', color: '#a855f7' },
      { file: 'leaves_spectral_fruity.png', name: 'Fruity Spectral Leaves', color: '#06b6d4' },
      { file: 'leaves_pine_cone.png', name: 'Pine Cone Leaves', color: '#15803d' },
      { file: 'leaves_cedar_cone.png', name: 'Cedar Cone Leaves', color: '#166534' },
    ],
  },
  {
    id: 'wool',
    displayName: 'Wool (16 Colors)',
    targetFile: 'wool_colored_white.png',
    variants: [
      { file: 'wool_colored_light_blue.png', name: 'Light Blue Wool', color: '#38bdf8' },
      { file: 'wool_colored_blue.png', name: 'Blue Wool', color: '#2563eb' },
      { file: 'wool_colored_silver.png', name: 'Silver Wool', color: '#cbd5e1' },
      { file: 'wool_colored_light_grey.png', name: 'Light Grey Wool', color: '#94a3b8' },
      { file: 'wool_colored_gray.png', name: 'Gray Wool', color: '#475569' },
      { file: 'wool_colored_black.png', name: 'Black Wool', color: '#0f172a' },
      { file: 'wool_colored_brown.png', name: 'Brown Wool', color: '#78350f' },
      { file: 'wool_colored_red.png', name: 'Red Wool', color: '#ef4444' },
      { file: 'wool_colored_orange.png', name: 'Orange Wool', color: '#f97316' },
      { file: 'wool_colored_yellow.png', name: 'Yellow Wool', color: '#facc15' },
      { file: 'wool_colored_lime.png', name: 'Lime Wool', color: '#84cc16' },
      { file: 'wool_colored_green.png', name: 'Green Wool', color: '#22c55e' },
      { file: 'wool_colored_cyan.png', name: 'Cyan Wool', color: '#06b6d4' },
      { file: 'wool_colored_purple.png', name: 'Purple Wool', color: '#a855f7' },
      { file: 'wool_colored_magenta.png', name: 'Magenta Wool', color: '#d946ef' },
      { file: 'wool_colored_pink.png', name: 'Pink Wool', color: '#f472b6' },
    ],
  },
  {
    id: 'concrete',
    displayName: 'Concrete (16 Colors)',
    targetFile: 'white_concrete.png',
    variants: [
      { file: 'light_gray_concrete.png', name: 'Light Gray Concrete', color: '#94a3b8' },
      { file: 'gray_concrete.png', name: 'Gray Concrete', color: '#475569' },
      { file: 'black_concrete.png', name: 'Black Concrete', color: '#0f172a' },
      { file: 'brown_concrete.png', name: 'Brown Concrete', color: '#713f12' },
      { file: 'red_concrete.png', name: 'Red Concrete', color: '#dc2626' },
      { file: 'orange_concrete.png', name: 'Orange Concrete', color: '#ea580c' },
      { file: 'yellow_concrete.png', name: 'Yellow Concrete', color: '#eab308' },
      { file: 'lime_concrete.png', name: 'Lime Concrete', color: '#65a30d' },
      { file: 'green_concrete.png', name: 'Green Concrete', color: '#16a34a' },
      { file: 'cyan_concrete.png', name: 'Cyan Concrete', color: '#0891b2' },
      { file: 'light_blue_concrete.png', name: 'Light Blue Concrete', color: '#0284c7' },
      { file: 'blue_concrete.png', name: 'Blue Concrete', color: '#2563eb' },
      { file: 'purple_concrete.png', name: 'Purple Concrete', color: '#7e22ce' },
      { file: 'magenta_concrete.png', name: 'Magenta Concrete', color: '#c026d3' },
      { file: 'pink_concrete.png', name: 'Pink Concrete', color: '#ec4899' },
    ],
  },
  {
    id: 'glass',
    displayName: 'Plain Glass (Alpha Locked)',
    targetFile: 'glass.png',
    isGlass: true,
    variants: [
      { file: 'glass_white.png', name: 'White Glass', color: '#ffffff' },
      { file: 'glass_silver.png', name: 'Silver Glass', color: '#cbd5e1' },
      { file: 'glass_light_gray.png', name: 'Light Gray Glass', color: '#94a3b8' },
      { file: 'glass_gray.png', name: 'Gray Glass', color: '#475569' },
      { file: 'glass_black.png', name: 'Black Glass', color: '#1e293b' },
      { file: 'glass_brown.png', name: 'Brown Glass', color: '#854d0e' },
      { file: 'glass_red.png', name: 'Red Glass', color: '#ef4444' },
      { file: 'glass_orange.png', name: 'Orange Glass', color: '#f97316' },
      { file: 'glass_yellow.png', name: 'Yellow Glass', color: '#facc15' },
      { file: 'glass_lime.png', name: 'Lime Glass', color: '#84cc16' },
      { file: 'glass_green.png', name: 'Green Glass', color: '#22c55e' },
      { file: 'glass_cyan.png', name: 'Cyan Glass', color: '#06b6d4' },
      { file: 'glass_light_blue.png', name: 'Light Blue Glass', color: '#38bdf8' },
      { file: 'glass_blue.png', name: 'Blue Glass', color: '#3b82f6' },
      { file: 'glass_purple.png', name: 'Purple Glass', color: '#a855f7' },
      { file: 'glass_magenta.png', name: 'Magenta Glass', color: '#d946ef' },
      { file: 'glass_pink.png', name: 'Pink Glass', color: '#f472b6' },
    ],
  },
  {
    id: 'patterned_glass',
    displayName: 'Patterned Glass (Alpha Locked)',
    targetFile: 'patterned_glass_white.png',
    isGlass: true,
    variants: [
      { file: 'patterned_glass_black.png', name: 'Black Patterned', color: '#1e293b' },
      { file: 'patterned_glass_blue.png', name: 'Blue Patterned', color: '#3b82f6' },
      { file: 'patterned_glass_brown.png', name: 'Brown Patterned', color: '#854d0e' },
      { file: 'patterned_glass_cyan.png', name: 'Cyan Patterned', color: '#06b6d4' },
      { file: 'patterned_glass_gray.png', name: 'Gray Patterned', color: '#64748b' },
      { file: 'patterned_glass_green.png', name: 'Green Patterned', color: '#22c55e' },
      { file: 'patterned_glass_light_blue.png', name: 'Light Blue Patterned', color: '#38bdf8' },
      { file: 'patterned_glass_light_gray.png', name: 'Light Gray Patterned', color: '#cbd5e1' },
      { file: 'patterned_glass_lime.png', name: 'Lime Patterned', color: '#84cc16' },
      { file: 'patterned_glass_magenta.png', name: 'Magenta Patterned', color: '#d946ef' },
      { file: 'patterned_glass_orange.png', name: 'Orange Patterned', color: '#f97316' },
      { file: 'patterned_glass_pink.png', name: 'Pink Patterned', color: '#f472b6' },
      { file: 'patterned_glass_purple.png', name: 'Purple Patterned', color: '#a855f7' },
      { file: 'patterned_glass_red.png', name: 'Red Patterned', color: '#ef4444' },
      { file: 'patterned_glass_yellow.png', name: 'Yellow Patterned', color: '#facc15' },
    ],
  },
  {
    id: 'hardened_clay',
    displayName: 'Hardened Clay / Terracotta',
    targetFile: 'hardened_clay.png',
    variants: [
      { file: 'hardened_clay_stained_white.png', name: 'White Clay', color: '#ffffff' },
      { file: 'hardened_clay_stained_silver.png', name: 'Silver Clay', color: '#cbd5e1' },
      { file: 'hardened_clay_stained_gray.png', name: 'Gray Clay', color: '#64748b' },
      { file: 'hardened_clay_stained_black.png', name: 'Black Clay', color: '#1e293b' },
      { file: 'hardened_clay_stained_brown.png', name: 'Brown Clay', color: '#78350f' },
      { file: 'hardened_clay_stained_red.png', name: 'Red Clay', color: '#b91c1c' },
      { file: 'hardened_clay_stained_orange.png', name: 'Orange Clay', color: '#c2410c' },
      { file: 'hardened_clay_stained_yellow.png', name: 'Yellow Clay', color: '#ca8a04' },
      { file: 'hardened_clay_stained_lime.png', name: 'Lime Clay', color: '#65a30d' },
      { file: 'hardened_clay_stained_green.png', name: 'Green Clay', color: '#15803d' },
      { file: 'hardened_clay_stained_cyan.png', name: 'Cyan Clay', color: '#0e7490' },
      { file: 'hardened_clay_stained_light_blue.png', name: 'Light Blue Clay', color: '#0284c7' },
      { file: 'hardened_clay_stained_blue.png', name: 'Blue Clay', color: '#1d4ed8' },
      { file: 'hardened_clay_stained_purple.png', name: 'Purple Clay', color: '#7e22ce' },
      { file: 'hardened_clay_stained_magenta.png', name: 'Magenta Clay', color: '#a21caf' },
      { file: 'hardened_clay_stained_pink.png', name: 'Pink Clay', color: '#be185d' },
    ],
  },
  {
    id: 'glazed_terracotta',
    displayName: 'Glazed Terracotta',
    targetFile: 'white_glazed_terracotta.png',
    variants: [
      { file: 'light_gray_glazed_terracotta.png', name: 'Light Gray Ceramic', color: '#cbd5e1' },
      { file: 'gray_glazed_terracotta.png', name: 'Gray Ceramic', color: '#64748b' },
      { file: 'black_glazed_terracotta.png', name: 'Black Ceramic', color: '#1e293b' },
      { file: 'brown_glazed_terracotta.png', name: 'Brown Ceramic', color: '#78350f' },
      { file: 'red_glazed_terracotta.png', name: 'Red Ceramic', color: '#ef4444' },
      { file: 'orange_glazed_terracotta.png', name: 'Orange Ceramic', color: '#f97316' },
      { file: 'yellow_glazed_terracotta.png', name: 'Yellow Ceramic', color: '#facc15' },
      { file: 'lime_glazed_terracotta.png', name: 'Lime Ceramic', color: '#84cc16' },
      { file: 'green_glazed_terracotta.png', name: 'Green Ceramic', color: '#22c55e' },
      { file: 'cyan_glazed_terracotta.png', name: 'Cyan Ceramic', color: '#06b6d4' },
      { file: 'light_blue_glazed_terracotta.png', name: 'Light Blue Ceramic', color: '#38bdf8' },
      { file: 'blue_glazed_terracotta.png', name: 'Blue Ceramic', color: '#3b82f6' },
      { file: 'purple_glazed_terracotta.png', name: 'Purple Ceramic', color: '#a855f7' },
      { file: 'magenta_glazed_terracotta.png', name: 'Magenta Ceramic', color: '#d946ef' },
      { file: 'pink_glazed_terracotta.png', name: 'Pink Ceramic', color: '#f472b6' },
    ],
  },
  {
    id: 'chalk',
    displayName: 'Chalk & Chalk Bricks',
    targetFile: 'chalk.png',
    variants: [
      { file: 'chalk_white.png', name: 'White Chalk', color: '#ffffff' },
      { file: 'chalk_black.png', name: 'Black Chalk', color: '#1e293b' },
      { file: 'chalk_blue.png', name: 'Blue Chalk', color: '#3b82f6' },
      { file: 'chalk_red.png', name: 'Red Chalk', color: '#ef4444' },
      { file: 'chalk_yellow.png', name: 'Yellow Chalk', color: '#facc15' },
      { file: 'chalk_green.png', name: 'Green Chalk', color: '#22c55e' },
      { file: 'chalk_bricks_white.png', name: 'White Chalk Bricks', color: '#ffffff' },
      { file: 'chalk_bricks_black.png', name: 'Black Chalk Bricks', color: '#1e293b' },
      { file: 'chalk_bricks_blue.png', name: 'Blue Chalk Bricks', color: '#3b82f6' },
      { file: 'chalk_bricks_red.png', name: 'Red Chalk Bricks', color: '#ef4444' },
      { file: 'chalk_bricks_yellow.png', name: 'Yellow Chalk Bricks', color: '#facc15' },
      { file: 'chalk_bricks_green.png', name: 'Green Chalk Bricks', color: '#22c55e' },
    ],
  },
  {
    id: 'neon',
    displayName: 'Neon Solids',
    targetFile: 'neon_white.png',
    variants: [
      { file: 'neon_black.png', name: 'Neon Black', color: '#1e293b' },
      { file: 'neon_blue.png', name: 'Neon Blue', color: '#38bdf8' },
      { file: 'neon_brown.png', name: 'Neon Brown', color: '#b45309' },
      { file: 'neon_cyan.png', name: 'Neon Cyan', color: '#06b6d4' },
      { file: 'neon_gray.png', name: 'Neon Gray', color: '#64748b' },
      { file: 'neon_green.png', name: 'Neon Green', color: '#22c55e' },
      { file: 'neon_light_blue.png', name: 'Neon Light Blue', color: '#7dd3fc' },
      { file: 'neon_light_gray.png', name: 'Neon Light Gray', color: '#cbd5e1' },
      { file: 'neon_lime.png', name: 'Neon Lime', color: '#a3e635' },
      { file: 'neon_magenta.png', name: 'Neon Magenta', color: '#f0abfc' },
      { file: 'neon_orange.png', name: 'Neon Orange', color: '#fb923c' },
      { file: 'neon_pink.png', name: 'Neon Pink', color: '#f472b6' },
      { file: 'neon_purple.png', name: 'Neon Purple', color: '#c084fc' },
      { file: 'neon_red.png', name: 'Neon Red', color: '#f87171' },
      { file: 'neon_yellow.png', name: 'Neon Yellow', color: '#fde047' },
    ],
  },
  {
    id: 'stone',
    displayName: 'Stone & Variants',
    targetFile: 'stone.png',
    variants: [
      { file: 'smooth_stone.png', name: 'Smooth Stone', color: '#94a3b8' },
      { file: 'stone_andesite.png', name: 'Raw Andesite', color: '#78716c' },
      { file: 'stone_andesite_smooth.png', name: 'Smooth Andesite', color: '#8a8580' },
      { file: 'engraved_andesite.png', name: 'Engraved Andesite', color: '#6c6662' },
      { file: 'andesite_brick.png', name: 'Andesite Brick', color: '#78716c' },
      { file: 'stone_diorite.png', name: 'Raw Diorite', color: '#e2e8f0' },
      { file: 'stone_diorite_smooth.png', name: 'Smooth Diorite', color: '#f1f5f9' },
      { file: 'engraved_diorite.png', name: 'Engraved Diorite', color: '#cbd5e1' },
      { file: 'diorite_brick.png', name: 'Diorite Brick', color: '#e2e8f0' },
      { file: 'stone_granite.png', name: 'Raw Granite', color: '#b45309' },
      { file: 'stone_granite_smooth.png', name: 'Smooth Granite', color: '#d97706' },
      { file: 'engraved_granite.png', name: 'Engraved Granite', color: '#92400e' },
      { file: 'granite_brick.png', name: 'Granite Brick', color: '#b45309' },
    ],
  },
  {
    id: 'stonebrick',
    displayName: 'Stone Bricks',
    targetFile: 'stonebrick.png',
    variants: [
      { file: 'stonebrick_mossy.png', name: 'Mossy Stone Bricks', color: '#4d7c0f' },
      { file: 'stonebrick_cracked.png', name: 'Cracked Stone Bricks', color: '#64748b' },
      { file: 'stonebrick_carved.png', name: 'Carved Stone Bricks', color: '#94a3b8' },
    ],
  },
  {
    id: 'messy_stone',
    displayName: 'Messy Stone & Compressed',
    targetFile: 'messy_stone.png',
    variants: [
      { file: 'carved_messy_stone.png', name: 'Carved Messy Stone', color: '#64748b' },
      { file: 'snowy_messy_stone.png', name: 'Snowy Messy Stone', color: '#e0f2fe' },
      { file: 'snowy_messy_stone_side.png', name: 'Snowy Messy Side', color: '#cbd5e1' },
      { file: 'compressed_messy_stone.png', name: 'Compressed Messy Stone', color: '#475569' },
      { file: 'extra_compressed_messy_stone.png', name: 'Extra Compressed', color: '#334155' },
      { file: 'super_compressed_messy_stone.png', name: 'Super Compressed', color: '#1e293b' },
      { file: 'hyper_compressed_messy_stone.png', name: 'Hyper Compressed', color: '#0f172a' },
      { file: 'ultra_compressed_messy_stone.png', name: 'Ultra Compressed', color: '#090d16' },
      { file: 'mega_compressed_messy_stone.png', name: 'Mega Compressed', color: '#04060a' },
    ],
  },
  {
    id: 'ores',
    displayName: 'Ores',
    targetFile: 'coal_ore.png',
    variants: [
      { file: 'iron_ore.png', name: 'Iron Ore', color: '#d97706' },
      { file: 'gold_ore.png', name: 'Gold Ore', color: '#facc15' },
      { file: 'diamond_ore.png', name: 'Diamond Ore', color: '#06b6d4' },
      { file: 'moonstone_ore.png', name: 'Moonstone Ore', color: '#38bdf8' },
      { file: 'emerald_ore.png', name: 'Emerald Ore', color: '#22c55e' },
      { file: 'lapis_ore.png', name: 'Lapis Ore', color: '#2563eb' },
    ],
  },
  {
    id: 'mineral_blocks',
    displayName: 'Mineral Blocks',
    targetFile: 'iron_block.png',
    variants: [
      { file: 'coal_block.png', name: 'Coal Block', color: '#1e293b' },
      { file: 'gold_block.png', name: 'Gold Block', color: '#facc15' },
      { file: 'diamond_block.png', name: 'Diamond Block', color: '#06b6d4' },
      { file: 'moonstone_block.png', name: 'Moonstone Block', color: '#38bdf8' },
      { file: 'emerald_block.png', name: 'Emerald Block', color: '#22c55e' },
      { file: 'lapis_block.png', name: 'Lapis Block', color: '#2563eb' },
    ],
  },
  {
    id: 'dirt',
    displayName: 'Dirt & Soil',
    targetFile: 'dirt.png',
    variants: [
      { file: 'coarse_dirt.png', name: 'Coarse Dirt', color: '#78350f' },
      { file: 'farmland.png', name: 'Farmland', color: '#451a03' },
      { file: 'fertilised_soil.png', name: 'Fertilised Soil', color: '#292524' },
      { file: 'podzol_top.png', name: 'Podzol Top', color: '#5c2b09' },
    ],
  },
  {
    id: 'grass',
    displayName: 'Grass Top',
    targetFile: 'grass_top.png',
    variants: [
      { file: 'pine_grass.png', name: 'Pine Grass', color: '#166534' },
      { file: 'pine_grass_block.png', name: 'Pine Grass Block', color: '#15803d' },
      { file: 'jungle_grass_block.png', name: 'Jungle Grass Block', color: '#16a34a' },
      { file: 'spectral_grass.png', name: 'Spectral Grass', color: '#06b6d4' },
    ],
  },
  {
    id: 'grass_side',
    displayName: 'Grass Side (Biome Sides)',
    targetFile: 'grass_side.png',
    variants: [
      { file: 'pine_grass_side.png', name: 'Pine Grass Side', color: '#15803d' },
      { file: 'jungle_grass_side.png', name: 'Jungle Grass Side', color: '#16a34a' },
      { file: 'spectral_grass_side.png', name: 'Spectral Grass Side', color: '#06b6d4' },
      { file: 'snowy_grass_side.png', name: 'Snowy Grass Side', color: '#e0f2fe' },
      { file: 'podzol_side.png', name: 'Podzol Side', color: '#78350f' },
    ],
  },
  {
    id: 'sand',
    displayName: 'Sand & Sandstone',
    targetFile: 'sand.png',
    variants: [
      { file: 'red_sand.png', name: 'Red Sand', color: '#c2410c' },
      { file: 'sandstone.png', name: 'Sandstone', color: '#e2b86e' },
      { file: 'sandstone_top.png', name: 'Sandstone Top', color: '#edd39d' },
      { file: 'sandstone_bottom.png', name: 'Sandstone Bottom', color: '#c49755' },
      { file: 'sandstone_normal.png', name: 'Sandstone Normal', color: '#e2b86e' },
      { file: 'sandstone_brick.png', name: 'Sandstone Brick', color: '#d4a359' },
      { file: 'chiseled_sandstone.png', name: 'Chiseled Sandstone', color: '#c49755' },
      { file: 'cut_sandstone.png', name: 'Cut Sandstone', color: '#e2b86e' },
      { file: 'red_sandstone.png', name: 'Red Sandstone', color: '#ea580c' },
      { file: 'red_sandstone_top.png', name: 'Red Sandstone Top', color: '#fb923c' },
      { file: 'red_sandstone_bottom.png', name: 'Red Sandstone Bottom', color: '#c2410c' },
      { file: 'red_sandstone_normal.png', name: 'Red Sandstone Normal', color: '#ea580c' },
      { file: 'red_sandstone_brick.png', name: 'Red Sandstone Brick', color: '#c2410c' },
      { file: 'chiseled_red_sandstone.png', name: 'Chiseled Red Sandstone', color: '#9a3412' },
      { file: 'cut_red_sandstone.png', name: 'Cut Red Sandstone', color: '#ea580c' },
    ],
  },
  {
    id: 'snow',
    displayName: 'Snow & Ice',
    targetFile: 'snow.png',
    variants: [
      { file: 'packed_snow.png', name: 'Packed Snow', color: '#e0f2fe' },
      { file: 'ice.png', name: 'Ice', color: '#bae6fd' },
      { file: 'ice_brick.png', name: 'Ice Brick', color: '#7dd3fc' },
    ],
  },
];

export const STANDALONE_BLOCKS: StandaloneBlock[] = [
  // Workstations & Furnaces (Full multi-face coverage)
  { name: 'Crafting Table Top', file: 'crafting_table_top.png', category: 'workstations' },
  { name: 'Crafting Table Side', file: 'crafting_table_side.png', category: 'workstations' },
  { name: 'Crafting Table Front', file: 'crafting_table_front.png', category: 'workstations' },
  { name: 'Crafting Table Bottom', file: 'crafting_table_bottom.png', category: 'workstations' },
  { name: 'Furnace Front', file: 'furnace_front.png', category: 'workstations' },
  { name: 'Furnace Front Lit', file: 'furnace_front_on.png', category: 'workstations' },
  { name: 'Furnace Side', file: 'furnace_side.png', category: 'workstations' },
  { name: 'Furnace Top', file: 'furnace_top.png', category: 'workstations' },
  { name: 'Furnace Bottom', file: 'furnace_bottom.png', category: 'workstations' },
  { name: 'Salvaging Table', file: 'salvaging_table.png', category: 'workstations' },
  { name: 'Salvaging Table Top', file: 'salvaging_table_top.png', category: 'workstations' },
  { name: 'Salvaging Table Side', file: 'salvaging_table_side.png', category: 'workstations' },
  { name: 'Potion Table', file: 'potion_table.png', category: 'workstations' },
  { name: 'Potion Table Top', file: 'potion_table_top.png', category: 'workstations' },
  { name: 'Potion Table Side', file: 'potion_table_side.png', category: 'workstations' },
  { name: 'Bookshelf', file: 'bookshelf.png', category: 'workstations' },
  { name: 'Empty Bookshelf', file: 'bookshelf_empty.png', category: 'workstations' },
  { name: 'Crate', file: 'crate.png', category: 'workstations' },

  // Chests (Top, Bottom, Front, Side, Back)
  { name: 'Wooden Chest Front', file: 'chest_front.png', category: 'chests' },
  { name: 'Wooden Chest Side', file: 'chest_side.png', category: 'chests' },
  { name: 'Wooden Chest Top', file: 'chest_top.png', category: 'chests' },
  { name: 'Wooden Chest Bottom', file: 'chest_bottom.png', category: 'chests' },
  { name: 'Wooden Chest Back', file: 'chest_back.png', category: 'chests' },
  { name: 'Iron Chest Front', file: 'iron_chest_front.png', category: 'chests' },
  { name: 'Iron Chest Side', file: 'iron_chest_side.png', category: 'chests' },
  { name: 'Iron Chest Top', file: 'iron_chest_top_1.png', category: 'chests' },
  { name: 'Iron Chest Bottom', file: 'iron_chest_bottom.png', category: 'chests' },
  { name: 'Iron Chest Back', file: 'iron_chest_back.png', category: 'chests' },
  { name: 'Moonstone Chest Front', file: 'moonstone_chest_front.png', category: 'chests' },
  { name: 'Moonstone Chest Side', file: 'moonstone_chest_side.png', category: 'chests' },
  { name: 'Moonstone Chest Top', file: 'moonstone_chest_top.png', category: 'chests' },
  { name: 'Moonstone Chest Bottom', file: 'moonstone_chest_bottom.png', category: 'chests' },
  { name: 'Moonstone Chest Back', file: 'moonstone_chest_back.png', category: 'chests' },

  // Utility & Protectors
  { name: 'Protector', file: 'protector.png', category: 'utility' },
  { name: 'Protector Tribe', file: 'protector_tribe.png', category: 'utility' },
  { name: 'Protector Faction', file: 'protector_faction.png', category: 'utility' },
  { name: 'Moonstone Explosive Side', file: 'moonstone_explosive_side.png', category: 'utility' },
  { name: 'Moonstone Explosive Top', file: 'moonstone_explosive_top.png', category: 'utility' },
  { name: 'Glowstone', file: 'glowstone.png', category: 'utility' },
  { name: 'Sea Lantern', file: 'sea_lantern.png', category: 'utility' },
  { name: 'Redstone Lamp Off', file: 'redstone_lamp_off.png', category: 'utility' },
  { name: 'Redstone Lamp On', file: 'redstone_lamp_on.png', category: 'utility' },
  { name: 'Sponge', file: 'sponge.png', category: 'utility' },

  // Nature & Crops
  { name: 'Fat Cactus Side', file: 'cactus_side.png', category: 'nature' },
  { name: 'Fat Cactus Top', file: 'cactus_top.png', category: 'nature' },
  { name: 'Dry Fat Cactus', file: 'cactus_dry.png', category: 'nature' },
  { name: 'Hay Block Side', file: 'hay_block_side.png', category: 'nature' },
  { name: 'Hay Block Top', file: 'hay_block_top.png', category: 'nature' },
  { name: 'Pine Cone Block Side', file: 'pine_cone_block_side.png', category: 'nature' },
  { name: 'Pine Cone Block Top', file: 'pine_cone_block_top.png', category: 'nature' },
  { name: 'Watermelon Side', file: 'watermelon_side.png', category: 'nature' },
  { name: 'Watermelon Top', file: 'watermelon_top.png', category: 'nature' },
  { name: 'Melon Side', file: 'melon_side.png', category: 'nature' },
  { name: 'Melon Top', file: 'melon_top.png', category: 'nature' },
  { name: 'Iron Watermelon Side', file: 'iron_watermelon_side.png', category: 'nature' },
  { name: 'Iron Watermelon Top', file: 'iron_watermelon_top.png', category: 'nature' },
  { name: 'Pumpkin Side', file: 'pumpkin_side.png', category: 'nature' },
  { name: 'Pumpkin Top', file: 'pumpkin_top.png', category: 'nature' },
  { name: 'Carved Pumpkin', file: 'carved_pumpkin.png', category: 'nature' },
  { name: "Jack O'Lantern", file: 'pumpkin_face_on.png', category: 'nature' },
  { name: 'Fat Brown Mushroom', file: 'fatBrownMushroom.png', category: 'nature' },
  { name: 'Fat Red Mushroom', file: 'fatRedMushroom.png', category: 'nature' },
  { name: 'Brown Mushroom Block', file: 'brown_mushroom_block.png', category: 'nature' },
  { name: 'Red Mushroom Block', file: 'red_mushroom_block.png', category: 'nature' },
  { name: 'Mushroom Stem', file: 'mushroom_stem.png', category: 'nature' },
  { name: 'Bone Block Side', file: 'bone_block_side.png', category: 'nature' },
  { name: 'Bone Block Top', file: 'bone_block_top.png', category: 'nature' },
  { name: 'Leather Block Side', file: 'leather_block_side.png', category: 'nature' },
  { name: 'Leather Block Top', file: 'leather_block_top.png', category: 'nature' },

  // Building & Dimension Blocks
  { name: 'Brick (Red)', file: 'brick.png', category: 'building' },
  { name: 'Obsidian', file: 'obsidian.png', category: 'building' },
  { name: 'Magma', file: 'magma.png', category: 'building' },
  { name: 'Bedrock', file: 'bedrock.png', category: 'building' },
  { name: 'Netherrack', file: 'netherrack.png', category: 'building' },
  { name: 'Nether Brick', file: 'nether_brick.png', category: 'building' },
  { name: 'Soul Sand', file: 'soul_sand.png', category: 'building' },
  { name: 'End Stone', file: 'end_stone.png', category: 'building' },
  { name: 'Gravel', file: 'gravel.png', category: 'building' },
  { name: 'Green Stone', file: 'green_stone.png', category: 'building' },
  { name: 'Green Bricks', file: 'green_bricks.png', category: 'building' },
  { name: 'Dark Green Bricks', file: 'dark_green_bricks.png', category: 'building' },
];

export type LoadedTextureSource = HTMLCanvasElement | HTMLImageElement;

export function vibrantTintToDataUrl(
  baseImg: LoadedTextureSource,
  hexColor: string,
  isGlass = false
): string {
  const w = baseImg instanceof HTMLImageElement ? baseImg.naturalWidth || baseImg.width : baseImg.width;
  const h = baseImg instanceof HTMLImageElement ? baseImg.naturalHeight || baseImg.height : baseImg.height;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return '';

  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(baseImg, 0, 0);

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  const cleanHex = hexColor.startsWith('#') ? hexColor : `#${hexColor}`;
  const rT = parseInt(cleanHex.slice(1, 3), 16) || 255;
  const gT = parseInt(cleanHex.slice(3, 5), 16) || 255;
  const bT = parseInt(cleanHex.slice(5, 7), 16) || 255;

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a === 0) continue;
    const lum = (data[i] * 77 + data[i + 1] * 150 + data[i + 2] * 29) >> 8;
    data[i] = Math.min(255, Math.round((lum * rT) / 205));
    data[i + 1] = Math.min(255, Math.round((lum * gT) / 205));
    data[i + 2] = Math.min(255, Math.round((lum * bT) / 205));
    if (isGlass) {
      data[i + 3] = a;
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return canvas.toDataURL('image/png');
}

function sourceToDataUrl(src: LoadedTextureSource): string {
  if (src instanceof HTMLCanvasElement) {
    return src.toDataURL('image/png');
  }
  const canvas = document.createElement('canvas');
  canvas.width = src.naturalWidth || src.width;
  canvas.height = src.naturalHeight || src.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.drawImage(src, 0, 0);
  return canvas.toDataURL('image/png');
}

function makeCanvas(draw: (ctx: CanvasRenderingContext2D) => void): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 16;
  const ctx = c.getContext('2d');
  if (ctx) draw(ctx);
  return c;
}

/**
 * Generates crisp procedural 16x16 starter pixel-art textures for Bloxd base families
 * and essential multi-face standalone blocks so creators can immediately build & test
 * a full texture pack without manually uploading 25 files first.
 */
export function createStarterDemoPackInputs(): {
  barrelImages: { side: HTMLCanvasElement; top: HTMLCanvasElement; bottom: HTMLCanvasElement };
  baseImages: Record<string, HTMLCanvasElement>;
  standaloneImages: Record<string, HTMLCanvasElement>;
} {
  const fillNoise = (
    ctx: CanvasRenderingContext2D,
    palette: string[],
    patternFn?: (x: number, y: number) => string | null
  ) => {
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const custom = patternFn?.(x, y);
        if (custom === 'TRANSPARENT') continue;
        const idx = (x * 7 + y * 13 + x * y) % palette.length;
        ctx.fillStyle = custom || palette[idx];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  };

  const planks = makeCanvas((ctx) =>
    fillNoise(ctx, ['#d4d4d8', '#e4e4e7', '#cbd5e1', '#f4f4f5'], (x, y) => {
      if (y % 4 === 0) return '#71717a';
      if ((y < 4 && x === 7) || (y >= 4 && y < 8 && x === 13) || (y >= 8 && y < 12 && x === 3) || (y >= 12 && x === 10)) {
        return '#8c8c96';
      }
      return null;
    })
  );

  const logs = makeCanvas((ctx) =>
    fillNoise(ctx, ['#94a3b8', '#cbd5e1', '#64748b'], (x, y) => {
      if (x % 3 === 0 && (x + y) % 5 !== 0) return '#475569';
      if (x === 5 || x === 11) return '#e2e8f0';
      return null;
    })
  );

  const logTops = makeCanvas((ctx) =>
    fillNoise(ctx, ['#e2e8f0', '#cbd5e1', '#f8fafc'], (x, y) => {
      const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5));
      if (d > 6.6) return '#475569';
      if (Math.abs(d - 4.5) < 0.6 || Math.abs(d - 2.0) < 0.6) return '#94a3b8';
      return null;
    })
  );

  const strippedLogs = makeCanvas((ctx) =>
    fillNoise(ctx, ['#e2e8f0', '#f1f5f9', '#cbd5e1'], (x, y) => (x % 4 === 0 && y % 2 === 0 ? '#94a3b8' : null))
  );

  const leaves = makeCanvas((ctx) =>
    fillNoise(ctx, ['#e2e8f0', '#cbd5e1', '#94a3b8'], (x, y) => ((x * 3 + y * 5) % 7 === 0 ? 'TRANSPARENT' : null))
  );

  const wool = makeCanvas((ctx) =>
    fillNoise(ctx, ['#f8fafc', '#e2e8f0', '#f1f5f9', '#cbd5e1'])
  );

  const concrete = makeCanvas((ctx) =>
    fillNoise(ctx, ['#f1f5f9', '#e2e8f0', '#edf2f7'])
  );

  const glass = makeCanvas((ctx) => {
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const border = x === 0 || y === 0 || x === 15 || y === 15;
        const shine = (x === 3 && y === 3) || (x === 4 && y === 2) || (x === 12 && y === 12);
        if (border) {
          ctx.fillStyle = 'rgba(248,250,252,0.92)';
          ctx.fillRect(x, y, 1, 1);
        } else if (shine) {
          ctx.fillStyle = 'rgba(255,255,255,0.72)';
          ctx.fillRect(x, y, 1, 1);
        } else {
          ctx.fillStyle = 'rgba(241,245,249,0.18)';
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
  });

  const patternedGlass = makeCanvas((ctx) => {
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const frame = x === 0 || y === 0 || x === 15 || y === 15 || Math.abs(x - y) === 0 || x + y === 15;
        ctx.fillStyle = frame ? 'rgba(248,250,252,0.88)' : 'rgba(226,232,240,0.22)';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const clay = makeCanvas((ctx) =>
    fillNoise(ctx, ['#e2e8f0', '#cbd5e1', '#d8dee9'])
  );

  const glazed = makeCanvas((ctx) =>
    fillNoise(ctx, ['#e2e8f0', '#f8fafc'], (x, y) => ((x + y) % 4 === 0 ? '#94a3b8' : null))
  );

  const chalk = makeCanvas((ctx) =>
    fillNoise(ctx, ['#f8fafc', '#f1f5f9', '#e2e8f0'])
  );

  const neon = makeCanvas((ctx) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(1, 1, 14, 14);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(2, 2, 12, 12);
  });

  const stone = makeCanvas((ctx) =>
    fillNoise(ctx, ['#cbd5e1', '#94a3b8', '#e2e8f0', '#b8c4d0'])
  );

  const stonebrick = makeCanvas((ctx) =>
    fillNoise(ctx, ['#cbd5e1', '#e2e8f0', '#b8c4d0'], (x, y) => {
      if (y === 0 || y === 8) return '#64748b';
      if ((y < 8 && x === 8) || (y >= 8 && x === 0)) return '#64748b';
      return null;
    })
  );

  const messyStone = makeCanvas((ctx) =>
    fillNoise(ctx, ['#94a3b8', '#cbd5e1', '#64748b', '#e2e8f0'], (x, y) =>
      (x + y * 2) % 6 === 0 ? '#475569' : null
    )
  );

  const ores = makeCanvas((ctx) =>
    fillNoise(ctx, ['#64748b', '#475569', '#94a3b8'], (x, y) => {
      const oreSpots =
        (x >= 3 && x <= 5 && y >= 3 && y <= 4) ||
        (x >= 10 && x <= 12 && y >= 5 && y <= 7) ||
        (x >= 5 && x <= 7 && y >= 10 && y <= 12);
      return oreSpots ? '#f8fafc' : null;
    })
  );

  const mineral = makeCanvas((ctx) =>
    fillNoise(ctx, ['#e2e8f0', '#f8fafc'], (x, y) =>
      x === 0 || y === 0 ? '#ffffff' : x === 15 || y === 15 ? '#94a3b8' : null
    )
  );

  const dirt = makeCanvas((ctx) =>
    fillNoise(ctx, ['#a16207', '#854d0e', '#92400e', '#78350f'])
  );

  const grassTop = makeCanvas((ctx) =>
    fillNoise(ctx, ['#cbd5e1', '#e2e8f0', '#94a3b8', '#f1f5f9'])
  );

  const grassSide = makeCanvas((ctx) => {
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const overhang = (x % 3 === 0 ? 4 : x % 2 === 0 ? 3 : 5);
        if (y < overhang) {
          ctx.fillStyle = (x + y) % 2 === 0 ? '#e2e8f0' : '#cbd5e1';
        } else {
          ctx.fillStyle = (x * 5 + y * 7) % 3 === 0 ? '#78350f' : '#92400e';
        }
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const sand = makeCanvas((ctx) =>
    fillNoise(ctx, ['#f1f5f9', '#e2e8f0', '#cbd5e1'])
  );

  const snow = makeCanvas((ctx) =>
    fillNoise(ctx, ['#ffffff', '#f8fafc', '#e2e8f0'])
  );

  const barrelSide = makeCanvas((ctx) =>
    fillNoise(ctx, ['#cbd5e1', '#94a3b8', '#e2e8f0'], (x, y) => {
      if (y === 3 || y === 12) return '#475569';
      if (x % 4 === 0) return '#64748b';
      return null;
    })
  );

  const barrelTop = makeCanvas((ctx) =>
    fillNoise(ctx, ['#e2e8f0', '#f8fafc', '#cbd5e1'], (x, y) => {
      if (x === 0 || y === 0 || x === 15 || y === 15) return '#64748b';
      if (x >= 3 && x <= 12 && y >= 3 && y <= 12 && (x + y) % 3 === 0) return '#ffffff';
      return null;
    })
  );

  const barrelBottom = makeCanvas((ctx) =>
    fillNoise(ctx, ['#94a3b8', '#64748b'], (x, y) => (y % 4 === 0 ? '#475569' : null))
  );

  // Crafting Table faces
  const craftingTop = makeCanvas((ctx) => {
    ctx.fillStyle = '#92400e';
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(1, 1, 14, 14);
    ctx.fillStyle = '#451a03';
    for (let i = 5; i <= 10; i += 5) {
      ctx.fillRect(i, 1, 1, 14);
      ctx.fillRect(1, i, 14, 1);
    }
  });

  const craftingSide = makeCanvas((ctx) => {
    ctx.fillStyle = '#9a602e';
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#5c3416';
    ctx.fillRect(0, 0, 16, 3);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(3, 5, 3, 5);
    ctx.fillRect(10, 5, 2, 6);
  });

  const craftingFront = makeCanvas((ctx) => {
    ctx.fillStyle = '#a16207';
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#451a03';
    ctx.fillRect(0, 0, 16, 3);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(4, 5, 8, 6);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(5, 6, 6, 4);
  });

  const craftingBottom = makeCanvas((ctx) =>
    fillNoise(ctx, ['#9a602e', '#78350f', '#854d0e'], (_x, y) => (y % 4 === 0 ? '#451a03' : null))
  );

  // Furnace faces
  const furnaceSide = makeCanvas((ctx) =>
    fillNoise(ctx, ['#64748b', '#475569', '#94a3b8'], (_x, y) => (y === 0 || y === 8 || y === 15 ? '#334155' : null))
  );

  const furnaceTop = makeCanvas((ctx) =>
    fillNoise(ctx, ['#64748b', '#94a3b8', '#475569'], (x, y) =>
      x === 0 || y === 0 || x === 15 || y === 15 ? '#334155' : null
    )
  );

  const furnaceBottom = makeCanvas((ctx) =>
    fillNoise(ctx, ['#475569', '#334155', '#64748b'])
  );

  const furnaceFront = makeCanvas((ctx) => {
    ctx.fillStyle = '#64748b';
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#334155';
    ctx.fillRect(2, 2, 12, 4);
    ctx.fillRect(3, 9, 10, 5);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(3, 3, 10, 2);
    ctx.fillRect(4, 10, 8, 4);
  });

  const furnaceFrontOn = makeCanvas((ctx) => {
    ctx.fillStyle = '#64748b';
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#334155';
    ctx.fillRect(2, 2, 12, 4);
    ctx.fillRect(3, 9, 10, 5);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(3, 3, 10, 2);
    ctx.fillRect(4, 10, 8, 4);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(5, 11, 6, 2);
  });

  const brick = makeCanvas((ctx) =>
    fillNoise(ctx, ['#b91c1c', '#991b1b', '#dc2626'], (x, y) => {
      if (y % 4 === 0) return '#e2e8f0';
      if ((Math.floor(y / 4) % 2 === 0 && x % 8 === 0) || (Math.floor(y / 4) % 2 === 1 && (x + 4) % 8 === 0)) {
        return '#e2e8f0';
      }
      return null;
    })
  );

  return {
    barrelImages: {
      side: barrelSide,
      top: barrelTop,
      bottom: barrelBottom,
    },
    baseImages: {
      planks,
      logs,
      log_tops: logTops,
      stripped_logs: strippedLogs,
      leaves,
      wool,
      concrete,
      glass,
      patterned_glass: patternedGlass,
      hardened_clay: clay,
      glazed_terracotta: glazed,
      chalk,
      neon,
      stone,
      stonebrick,
      messy_stone: messyStone,
      ores,
      mineral_blocks: mineral,
      dirt,
      grass: grassTop,
      grass_side: grassSide,
      sand,
      snow,
    },
    standaloneImages: {
      'crafting_table_top.png': craftingTop,
      'crafting_table_side.png': craftingSide,
      'crafting_table_front.png': craftingFront,
      'crafting_table_bottom.png': craftingBottom,
      'furnace_front.png': furnaceFront,
      'furnace_front_on.png': furnaceFrontOn,
      'furnace_side.png': furnaceSide,
      'furnace_top.png': furnaceTop,
      'furnace_bottom.png': furnaceBottom,
      'brick.png': brick,
    },
  };
}

export interface GeneratePackOptions {
  fallbackZip: JSZip | null;
  barrelImages: {
    side?: LoadedTextureSource | null;
    top?: LoadedTextureSource | null;
    bottom?: LoadedTextureSource | null;
  };
  foodStates: Array<{ checked: boolean; color: string }>;
  baseImages: Record<string, LoadedTextureSource | undefined>;
  variantStates: Record<string, Array<{ checked: boolean; color: string }>>;
  standaloneImages: Record<string, LoadedTextureSource | undefined>;
  autoCopyLogTopIfMissing: boolean;
  onProgress?: (percent: number, label: string) => void;
}

export interface GeneratedTextureEntry {
  path: string;
  fileName: string;
  dataUrl?: string;
}

export interface GeneratePackResult {
  blob: Blob;
  totalFiles: number;
  generatedCount: number;
  fallbackPreservedCount: number;
  previewEntries: GeneratedTextureEntry[];
  textureMap: Record<string, string>;
}

const SHOWCASE_3D_BASE_OVERRIDES: Record<string, string[]> = {
  planks: ['planks_maple.png', 'planks_pine.png', 'planks_cherry.png'],
  logs: ['log_maple.png', 'log_pine.png', 'log_cherry.png'],
  log_tops: ['log_maple_top.png', 'log_pine_top.png', 'log_cherry_top.png'],
  leaves: ['leaves_maple.png', 'leaves_cherry.png', 'leaves_pine.png'],
  glass: ['glass.png', 'glass_cyan.png', 'glass_emerald.png'],
  stone: ['stone.png', 'smooth_stone.png'],
  stonebrick: ['stonebrick.png', 'stonebrick_mossy.png'],
  ores: ['coal_ore.png', 'diamond_ore.png', 'emerald_ore.png'],
  mineral_blocks: ['iron_block.png', 'gold_block.png', 'diamond_block.png', 'emerald_block.png'],
  dirt: ['dirt.png'],
  grass: ['grass_top.png', 'pine_grass.png', 'spectral_grass.png'],
  grass_side: ['grass_side.png', 'pine_grass_side.png', 'snowy_grass_side.png'],
  sand: ['sand.png', 'sandstone.png'],
  snow: ['snow.png', 'ice.png'],
};

export function buildLivePreviewTextureMap(options: {
  barrelImages: GeneratePackOptions['barrelImages'];
  foodStates: GeneratePackOptions['foodStates'];
  baseImages: GeneratePackOptions['baseImages'];
  variantStates: GeneratePackOptions['variantStates'];
  standaloneImages: GeneratePackOptions['standaloneImages'];
  autoCopyLogTopIfMissing: boolean;
}): Record<string, string> {
  const map: Record<string, string> = {};
  const {
    barrelImages,
    foodStates,
    baseImages,
    variantStates,
    standaloneImages,
    autoCopyLogTopIfMissing,
  } = options;

  // Barrels (Apple, Melon-like Pear, Bread for diorama & single block preview)
  const bSide = barrelImages.side || null;
  const bTop = barrelImages.top || barrelImages.side || null;
  const bBottom = barrelImages.bottom || barrelImages.side || null;
  FOOD_BARREL_ITEMS.forEach((item, idx) => {
    const st = foodStates[idx] || { checked: true, color: item.color };
    if (!st.checked) return;
    if (item.isPotato && bSide) {
      map['potato_block.png'] = vibrantTintToDataUrl(bSide, st.color);
    } else if (item.isBread) {
      if (bTop) map['bread_block_top.png'] = vibrantTintToDataUrl(bTop, st.color);
      if (bSide) {
        const s = vibrantTintToDataUrl(bSide, st.color);
        map['bread_block_side.png'] = s;
        map['bread_block_front.png'] = s;
        map['bread_block_back.png'] = s;
      }
      if (bBottom) map['bread_block_bottom.png'] = vibrantTintToDataUrl(bBottom, st.color);
    } else {
      if (bTop) map[`${item.prefix}_top.png`] = vibrantTintToDataUrl(bTop, st.color);
      if (bSide) map[`${item.prefix}_side.png`] = vibrantTintToDataUrl(bSide, st.color);
      if (bBottom) map[`${item.prefix}_bottom.png`] = vibrantTintToDataUrl(bBottom, st.color);
    }
  });

  // Key base families & showcase variants
  const hasExplicitLogTopBase = Boolean(baseImages['log_tops']);
  for (const cfg of BASE_CONFIGS) {
    const baseImg = baseImages[cfg.id];
    if (!baseImg) continue;
    const states = variantStates[cfg.id] || [];
    const wantedFiles = SHOWCASE_3D_BASE_OVERRIDES[cfg.id];
    const baseUrl = sourceToDataUrl(baseImg);
    map[cfg.targetFile] = baseUrl;
    if (cfg.isStrippedLog) {
      map[cfg.targetFile.replace('.png', '_top.png')] = baseUrl;
    } else if (cfg.isLog && !hasExplicitLogTopBase && autoCopyLogTopIfMissing) {
      map[cfg.targetFile.replace('.png', '_top.png')] = baseUrl;
    }

    cfg.variants.forEach((v, idx) => {
      if (wantedFiles && !wantedFiles.includes(v.file)) return;
      const st = states[idx] || { checked: true, color: v.color };
      if (!st.checked) return;
      const tinted = vibrantTintToDataUrl(baseImg, st.color, !!cfg.isGlass);
      map[v.file] = tinted;
      if (cfg.isStrippedLog) {
        map[v.file.replace('.png', '_top.png')] = tinted;
      } else if (cfg.isLog && !hasExplicitLogTopBase && autoCopyLogTopIfMissing) {
        map[v.file.replace('.png', '_top.png')] = tinted;
      }
    });
  }

  // Standalone faces (Crafting Table, Furnace, Chests, Brick, etc.)
  for (const blk of STANDALONE_BLOCKS) {
    const src = standaloneImages[blk.file];
    if (src) {
      map[blk.file] = sourceToDataUrl(src);
    }
  }

  return map;
}

export async function extractZipTexturesFor3D(zip: JSZip): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  const entries = Object.values(zip.files);
  for (const entry of entries) {
    if (entry.dir) continue;
    const lower = entry.name.toLowerCase();
    if (!lower.endsWith('.png')) continue;
    const baseName = entry.name.split('/').pop() || '';
    if (!baseName) continue;
    const b64 = await entry.async('base64');
    out[baseName.toLowerCase()] = `data:image/png;base64,${b64}`;
  }
  return out;
}

export async function generateBloxdPackZip(options: GeneratePackOptions): Promise<GeneratePackResult> {
  const {
    fallbackZip,
    barrelImages,
    foodStates,
    baseImages,
    variantStates,
    standaloneImages,
    autoCopyLogTopIfMissing,
    onProgress,
  } = options;

  const outZip = new JSZip();
  const writtenPaths = new Set<string>();
  const previewEntries: GeneratedTextureEntry[] = [];
  const textureMap: Record<string, string> = {};
  let generatedCount = 0;

  const writePngBase64 = (fileName: string, dataUrl: string) => {
    const cleanPath = `textures/${fileName}`;
    const b64 = dataUrl.split(',')[1];
    if (!b64) return;
    outZip.file(cleanPath, b64, { base64: true });
    writtenPaths.add(cleanPath.toLowerCase());
    textureMap[fileName.toLowerCase()] = dataUrl;
    generatedCount++;
    if (previewEntries.length < 64) {
      previewEntries.push({ path: cleanPath, fileName, dataUrl });
    }
  };

  let totalTasks = STANDALONE_BLOCKS.length + FOOD_BARREL_ITEMS.length;
  BASE_CONFIGS.forEach((c) => (totalTasks += 1 + c.variants.length));
  let completed = 0;

  const bump = (label: string) => {
    completed++;
    const pct = Math.min(95, Math.round((completed / Math.max(1, totalTasks)) * 88));
    onProgress?.(pct, label);
  };

  const yieldThread = () => new Promise((r) => setTimeout(r, 0));

  // 1. Food Barrels (Triple Base)
  const bSide = barrelImages.side || null;
  const bTop = barrelImages.top || barrelImages.side || null;
  const bBottom = barrelImages.bottom || barrelImages.side || null;

  for (let i = 0; i < FOOD_BARREL_ITEMS.length; i++) {
    const item = FOOD_BARREL_ITEMS[i];
    const state = foodStates[i] || { checked: true, color: item.color };

    if (state.checked) {
      if (item.isPotato && bSide) {
        writePngBase64('potato_block.png', vibrantTintToDataUrl(bSide, state.color));
      } else if (item.isBread) {
        if (bTop) writePngBase64('bread_block_top.png', vibrantTintToDataUrl(bTop, state.color));
        if (bSide) {
          const sideUrl = vibrantTintToDataUrl(bSide, state.color);
          writePngBase64('bread_block_side.png', sideUrl);
          writePngBase64('bread_block_front.png', sideUrl);
          writePngBase64('bread_block_back.png', sideUrl);
        }
        if (bBottom) writePngBase64('bread_block_bottom.png', vibrantTintToDataUrl(bBottom, state.color));
      } else {
        if (bTop) writePngBase64(`${item.prefix}_top.png`, vibrantTintToDataUrl(bTop, state.color));
        if (bSide) writePngBase64(`${item.prefix}_side.png`, vibrantTintToDataUrl(bSide, state.color));
        if (bBottom) writePngBase64(`${item.prefix}_bottom.png`, vibrantTintToDataUrl(bBottom, state.color));
      }
    }
    bump(`Food barrel: ${item.name}`);
    if (i % 3 === 0) await yieldThread();
  }

  // 2. Base Families & Variants
  const hasExplicitLogTopBase = Boolean(baseImages['log_tops']);

  for (const config of BASE_CONFIGS) {
    const baseImg = baseImages[config.id];
    const states = variantStates[config.id] || [];

    if (baseImg) {
      const baseUrl = sourceToDataUrl(baseImg);
      writePngBase64(config.targetFile, baseUrl);
      if (config.isStrippedLog) {
        writePngBase64(config.targetFile.replace('.png', '_top.png'), baseUrl);
      } else if (config.isLog && !hasExplicitLogTopBase && autoCopyLogTopIfMissing) {
        writePngBase64(config.targetFile.replace('.png', '_top.png'), baseUrl);
      }
    }
    bump(`Base: ${config.displayName}`);

    for (let i = 0; i < config.variants.length; i++) {
      const v = config.variants[i];
      const st = states[i] || { checked: true, color: v.color };

      if (baseImg && st.checked) {
        const tintedUrl = vibrantTintToDataUrl(baseImg, st.color, !!config.isGlass);
        writePngBase64(v.file, tintedUrl);
        if (config.isStrippedLog) {
          writePngBase64(v.file.replace('.png', '_top.png'), tintedUrl);
        } else if (config.isLog && !hasExplicitLogTopBase && autoCopyLogTopIfMissing) {
          writePngBase64(v.file.replace('.png', '_top.png'), tintedUrl);
        }
      }
      bump(`Variant: ${v.name}`);
      if (i % 5 === 0) await yieldThread();
    }
  }

  // 3. Standalone Multi-Face & Unique Blocks
  for (let i = 0; i < STANDALONE_BLOCKS.length; i++) {
    const blk = STANDALONE_BLOCKS[i];
    const userSrc = standaloneImages[blk.file];
    if (userSrc) {
      writePngBase64(blk.file, sourceToDataUrl(userSrc));
    }
    bump(`Standalone: ${blk.name}`);
    if (i % 6 === 0) await yieldThread();
  }

  // 4. Full Fallback ZIP Pass-Through (preserves every untouched texture, item, sky, UI file!)
  let fallbackPreservedCount = 0;
  if (fallbackZip) {
    onProgress?.(92, 'Preserving untouched official pack files...');
    const entries = Object.values(fallbackZip.files);
    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      if (entry.dir) continue;
      const normalized = entry.name.replace(/^\/+/, '');
      const isRootPng = !normalized.includes('/') && normalized.toLowerCase().endsWith('.png');
      const targetPath = isRootPng ? `textures/${normalized}` : normalized;

      if (!writtenPaths.has(targetPath.toLowerCase())) {
        const bytes = await entry.async('uint8array');
        outZip.file(targetPath, bytes);
        writtenPaths.add(targetPath.toLowerCase());
        fallbackPreservedCount++;
      }
      if (i % 25 === 0) await yieldThread();
    }
  }

  onProgress?.(97, 'Compressing Bloxd.io ZIP archive...');
  await yieldThread();

  const blob = await outZip.generateAsync({ type: 'blob', compression: 'STORE' });
  onProgress?.(100, 'Pack generated successfully');

  return {
    blob,
    totalFiles: writtenPaths.size,
    generatedCount,
    fallbackPreservedCount,
    previewEntries,
    textureMap,
  };
}
