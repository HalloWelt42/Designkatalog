// Erzeugt: feste Klassenlisten, damit Tailwind jede Variante findet (keine zusammengesetzten Namen).
// Neu erzeugen statt von Hand ändern, wenn Stufen dazukommen.

export const GRID_COLS = {
  'base': { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4', 5: 'grid-cols-5', 6: 'grid-cols-6', 7: 'grid-cols-7', 8: 'grid-cols-8', 9: 'grid-cols-9', 10: 'grid-cols-10', 11: 'grid-cols-11', 12: 'grid-cols-12' },
  'sm': { 1: 'sm:grid-cols-1', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-4', 5: 'sm:grid-cols-5', 6: 'sm:grid-cols-6', 7: 'sm:grid-cols-7', 8: 'sm:grid-cols-8', 9: 'sm:grid-cols-9', 10: 'sm:grid-cols-10', 11: 'sm:grid-cols-11', 12: 'sm:grid-cols-12' },
  'md': { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4', 5: 'md:grid-cols-5', 6: 'md:grid-cols-6', 7: 'md:grid-cols-7', 8: 'md:grid-cols-8', 9: 'md:grid-cols-9', 10: 'md:grid-cols-10', 11: 'md:grid-cols-11', 12: 'md:grid-cols-12' },
  'lg': { 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6', 7: 'lg:grid-cols-7', 8: 'lg:grid-cols-8', 9: 'lg:grid-cols-9', 10: 'lg:grid-cols-10', 11: 'lg:grid-cols-11', 12: 'lg:grid-cols-12' },
  'xl': { 1: 'xl:grid-cols-1', 2: 'xl:grid-cols-2', 3: 'xl:grid-cols-3', 4: 'xl:grid-cols-4', 5: 'xl:grid-cols-5', 6: 'xl:grid-cols-6', 7: 'xl:grid-cols-7', 8: 'xl:grid-cols-8', 9: 'xl:grid-cols-9', 10: 'xl:grid-cols-10', 11: 'xl:grid-cols-11', 12: 'xl:grid-cols-12' },
  '2xl': { 1: '2xl:grid-cols-1', 2: '2xl:grid-cols-2', 3: '2xl:grid-cols-3', 4: '2xl:grid-cols-4', 5: '2xl:grid-cols-5', 6: '2xl:grid-cols-6', 7: '2xl:grid-cols-7', 8: '2xl:grid-cols-8', 9: '2xl:grid-cols-9', 10: '2xl:grid-cols-10', 11: '2xl:grid-cols-11', 12: '2xl:grid-cols-12' },
};

export const COL_SPAN = {
  'base': { 1: 'col-span-1', 2: 'col-span-2', 3: 'col-span-3', 4: 'col-span-4', 5: 'col-span-5', 6: 'col-span-6', 7: 'col-span-7', 8: 'col-span-8', 9: 'col-span-9', 10: 'col-span-10', 11: 'col-span-11', 12: 'col-span-12' },
  'sm': { 1: 'sm:col-span-1', 2: 'sm:col-span-2', 3: 'sm:col-span-3', 4: 'sm:col-span-4', 5: 'sm:col-span-5', 6: 'sm:col-span-6', 7: 'sm:col-span-7', 8: 'sm:col-span-8', 9: 'sm:col-span-9', 10: 'sm:col-span-10', 11: 'sm:col-span-11', 12: 'sm:col-span-12' },
  'md': { 1: 'md:col-span-1', 2: 'md:col-span-2', 3: 'md:col-span-3', 4: 'md:col-span-4', 5: 'md:col-span-5', 6: 'md:col-span-6', 7: 'md:col-span-7', 8: 'md:col-span-8', 9: 'md:col-span-9', 10: 'md:col-span-10', 11: 'md:col-span-11', 12: 'md:col-span-12' },
  'lg': { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4', 5: 'lg:col-span-5', 6: 'lg:col-span-6', 7: 'lg:col-span-7', 8: 'lg:col-span-8', 9: 'lg:col-span-9', 10: 'lg:col-span-10', 11: 'lg:col-span-11', 12: 'lg:col-span-12' },
  'xl': { 1: 'xl:col-span-1', 2: 'xl:col-span-2', 3: 'xl:col-span-3', 4: 'xl:col-span-4', 5: 'xl:col-span-5', 6: 'xl:col-span-6', 7: 'xl:col-span-7', 8: 'xl:col-span-8', 9: 'xl:col-span-9', 10: 'xl:col-span-10', 11: 'xl:col-span-11', 12: 'xl:col-span-12' },
  '2xl': { 1: '2xl:col-span-1', 2: '2xl:col-span-2', 3: '2xl:col-span-3', 4: '2xl:col-span-4', 5: '2xl:col-span-5', 6: '2xl:col-span-6', 7: '2xl:col-span-7', 8: '2xl:col-span-8', 9: '2xl:col-span-9', 10: '2xl:col-span-10', 11: '2xl:col-span-11', 12: '2xl:col-span-12' },
};

export const COL_START = {
  'base': { 1: 'col-start-1', 2: 'col-start-2', 3: 'col-start-3', 4: 'col-start-4', 5: 'col-start-5', 6: 'col-start-6', 7: 'col-start-7', 8: 'col-start-8', 9: 'col-start-9', 10: 'col-start-10', 11: 'col-start-11', 12: 'col-start-12' },
  'sm': { 1: 'sm:col-start-1', 2: 'sm:col-start-2', 3: 'sm:col-start-3', 4: 'sm:col-start-4', 5: 'sm:col-start-5', 6: 'sm:col-start-6', 7: 'sm:col-start-7', 8: 'sm:col-start-8', 9: 'sm:col-start-9', 10: 'sm:col-start-10', 11: 'sm:col-start-11', 12: 'sm:col-start-12' },
  'md': { 1: 'md:col-start-1', 2: 'md:col-start-2', 3: 'md:col-start-3', 4: 'md:col-start-4', 5: 'md:col-start-5', 6: 'md:col-start-6', 7: 'md:col-start-7', 8: 'md:col-start-8', 9: 'md:col-start-9', 10: 'md:col-start-10', 11: 'md:col-start-11', 12: 'md:col-start-12' },
  'lg': { 1: 'lg:col-start-1', 2: 'lg:col-start-2', 3: 'lg:col-start-3', 4: 'lg:col-start-4', 5: 'lg:col-start-5', 6: 'lg:col-start-6', 7: 'lg:col-start-7', 8: 'lg:col-start-8', 9: 'lg:col-start-9', 10: 'lg:col-start-10', 11: 'lg:col-start-11', 12: 'lg:col-start-12' },
  'xl': { 1: 'xl:col-start-1', 2: 'xl:col-start-2', 3: 'xl:col-start-3', 4: 'xl:col-start-4', 5: 'xl:col-start-5', 6: 'xl:col-start-6', 7: 'xl:col-start-7', 8: 'xl:col-start-8', 9: 'xl:col-start-9', 10: 'xl:col-start-10', 11: 'xl:col-start-11', 12: 'xl:col-start-12' },
  '2xl': { 1: '2xl:col-start-1', 2: '2xl:col-start-2', 3: '2xl:col-start-3', 4: '2xl:col-start-4', 5: '2xl:col-start-5', 6: '2xl:col-start-6', 7: '2xl:col-start-7', 8: '2xl:col-start-8', 9: '2xl:col-start-9', 10: '2xl:col-start-10', 11: '2xl:col-start-11', 12: '2xl:col-start-12' },
};

export const GAP = {
  '0': 'gap-0', '0.5': 'gap-0.5', '1': 'gap-1', '1.5': 'gap-1.5', '2': 'gap-2', '2.5': 'gap-2.5', '3': 'gap-3', '4': 'gap-4', '5': 'gap-5', '6': 'gap-6', '7': 'gap-7', '8': 'gap-8', '10': 'gap-10', '12': 'gap-12', '16': 'gap-16', '20': 'gap-20', '24': 'gap-24', '32': 'gap-32'
};

export const GAP_X = {
  '0': 'gap-x-0', '0.5': 'gap-x-0.5', '1': 'gap-x-1', '1.5': 'gap-x-1.5', '2': 'gap-x-2', '2.5': 'gap-x-2.5', '3': 'gap-x-3', '4': 'gap-x-4', '5': 'gap-x-5', '6': 'gap-x-6', '7': 'gap-x-7', '8': 'gap-x-8', '10': 'gap-x-10', '12': 'gap-x-12', '16': 'gap-x-16', '20': 'gap-x-20', '24': 'gap-x-24', '32': 'gap-x-32'
};

export const GAP_Y = {
  '0': 'gap-y-0', '0.5': 'gap-y-0.5', '1': 'gap-y-1', '1.5': 'gap-y-1.5', '2': 'gap-y-2', '2.5': 'gap-y-2.5', '3': 'gap-y-3', '4': 'gap-y-4', '5': 'gap-y-5', '6': 'gap-y-6', '7': 'gap-y-7', '8': 'gap-y-8', '10': 'gap-y-10', '12': 'gap-y-12', '16': 'gap-y-16', '20': 'gap-y-20', '24': 'gap-y-24', '32': 'gap-y-32'
};

export const HEIGHT = {
  '0': 'h-0', '0.5': 'h-0.5', '1': 'h-1', '1.5': 'h-1.5', '2': 'h-2', '2.5': 'h-2.5', '3': 'h-3', '4': 'h-4', '5': 'h-5', '6': 'h-6', '7': 'h-7', '8': 'h-8', '10': 'h-10', '12': 'h-12', '16': 'h-16', '20': 'h-20', '24': 'h-24', '32': 'h-32'
};

export const WIDTH = {
  '0': 'w-0', '0.5': 'w-0.5', '1': 'w-1', '1.5': 'w-1.5', '2': 'w-2', '2.5': 'w-2.5', '3': 'w-3', '4': 'w-4', '5': 'w-5', '6': 'w-6', '7': 'w-7', '8': 'w-8', '10': 'w-10', '12': 'w-12', '16': 'w-16', '20': 'w-20', '24': 'w-24', '32': 'w-32'
};

export const SPACE_STEPS = [0, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 10, 12, 16, 20, 24, 32];
