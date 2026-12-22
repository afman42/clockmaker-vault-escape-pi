// config.js — the vault's constants: palette, room layout, hotspots, puzzle chain, items, clues.
export const W=1280;export const H=720;export const HUD_H=72;export const INV_Y=632;export const ROOM_H=INV_Y-HUD_H;export const WALLS=['workshop','vault','alcove'];
export const WALL_NAMES={ workshop: 'Workshop Wall',vault: 'The Vault Wall',alcove: 'Window Alcove' };
export const FONT={
 serif: "'DejaVu Serif', Georgia, 'Times New Roman', serif",
 sans: "'DejaVu Sans', 'Liberation Sans', Arial, sans-serif",
 mono: "'DejaVu Sans Mono', 'Courier New', monospace",
};
export const PALETTE={
 night: '#05090a',
 wallTop: '#0b2222',
 wallMid: '#12322f',
 wallLow: '#0d2724',
 wainscot: '#0a1f1c',
 wainscotLine: '#1b423b',
 floorNear: '#4a2c16',
 floorFar: '#2a1a0e',
 rug: '#6d2230',
 rugDark: '#4a1420',
 rugGold: '#c79a4a',
 wood: '#5c3620',
 woodDark: '#33190c',
 woodLight: '#8a5a2e',
 brass: '#c79a4a',
 brassLight: '#f0cf8a',
 brassDark: '#7c5a1e',
 steel: '#4b525c',
 steelDark: '#242a31',
 steelLight: '#7d8794',
 amber: '#ffb45a',
 amberSoft: '#ffd98a',
 lamp: '#ffcb74',
 violet: '#b07cff',
 cyan: '#6fe6d8',
 cream: '#f3e6c8',
 red: '#ff5540',
 green: '#57c98a',
 ink: '#1b1206',
};
export const HOTSPOTS={
 workshop: [
  { id: 'clock',rect: [56,96,190,482],glint: [150,168],label: 'Grandfather Clock',panel: 'clock' },
  { id: 'lamp',rect: [522,304,78,88],glint: [561,339],label: 'Oil Lamp' },
  { id: 'drawer',rect: [356,404,150,96],glint: [431,452],label: 'Desk Drawer' },
  { id: 'cabinet',rect: [588,398,160,126],glint: [668,462],label: 'Locked Cabinet' },
  { id: 'shelves',rect: [790,120,262,190],glint: [920,200],label: 'Clock Parts Shelf' },
  { id: 'blueprint',rect: [1058,138,184,204],glint: [1150,240],label: 'Vault Blueprint' },
 ],
 vault: [
  { id: 'fusebox',rect: [94,178,124,154],glint: [156,255],label: 'Fuse Box' },
  { id: 'vaultdoor',rect: [300,96,404,474],glint: [500,330],label: 'Vault Door' },
  { id: 'keypad',rect: [714,254,84,116],glint: [756,312],label: 'Keypad Panel',panel: 'keypad' },
  { id: 'valve',rect: [788,250,86,102],glint: [831,301],label: 'Copper Valve' },
  { id: 'vent',rect: [896,508,138,80],glint: [965,548],label: 'Vent Grille' },
  { id: 'crates',rect: [1040,388,204,212],glint: [1140,492],label: 'Clock Parts Crates' },
 ],
 alcove: [
  { id: 'coat',rect: [16,166,92,410],glint: [62,300],label: 'Coat Stand' },
  { id: 'portrait',rect: [208,138,156,236],glint: [286,256],label: "Clockmaker's Portrait",panel: 'portrait' },
  { id: 'window',rect: [418,86,344,336],glint: [590,250],label: 'Arched Window' },
  { id: 'safe',rect: [816,368,148,158],glint: [890,447],label: 'Small Safe',panel: 'safe' },
  { id: 'bookshelf',rect: [998,138,226,388],glint: [1111,330],label: 'Bookshelf',panel: 'bookshelf' },
  { id: 'plant',rect: [108,438,116,166],glint: [166,520],label: 'Potted Fern' },
 ],
};
export const ARROWS={
 left: { x: 26,y: 352,r: 21 },
 right: { x: 1254,y: 352,r: 21 },
};export const SLOT={ x0: 442,y: 643,w: 72,h: 64,gap: 8,n: 5 };
export const ITEMS={
 screwdriver: { name: 'Screwdriver',short: 'Screwdriver',desc: 'Flat-head. Fits the vent screws.' },
 brassKey: { name: 'Brass Key',short: 'Brass Key',desc: 'Small and warm. Something is locked.' },
 fuse: { name: 'Spare Fuse',short: 'Spare Fuse',desc: 'A ceramic fuse, still good.' },
 uvTorch: { name: 'UV Torch',short: 'UV Torch',desc: 'Violet beam. Shows hidden ink.' },
 gear: { name: 'Brass Gear',short: 'Brass Gear',desc: 'A toothed gear. Something is missing one.' },
};export const CODE=[4,1,9,3];export const CLOCK_TARGET={ hour: 7,minute: 25 };export const SAFE_TARGET=[7,25];
export const BOOK_ORDER=[
 { colour: 'amber',hex: '#e0a020',digit: '4' },
 { colour: 'cobalt',hex: '#2b6fd6',digit: '1' },
 { colour: 'emerald',hex: '#1e9c5a',digit: '9' },
 { colour: 'ruby',hex: '#c23a3a',digit: '3' },
];export const BOOK_SHELF_ORDER=[2,0,3,1];
export const CLUES={
 letterTitle: 'A letter, sealed in wax',
 letter: [
  'My dear apprentice —',
  'the workshop is yours now, but the vault keeps its own counsel.',
  'She stopped at twenty-five past seven; that is when I sealed it.',
  'Fit the spare fuse, and let violet light show what the eye cannot see.',
  'Read my books in the order of the light: amber, cobalt, emerald, ruby.',
  '— E. Thorne, Clockmaker',
 ],
 blueprint: 'Blueprint of the vault mechanism: a spoked wheel, four pins, and a keypad. Note in the margin: “the code hides in my portrait — violet shows it.”',
 safeNote: 'A diary page: “Violet light shows what the eye cannot see. Read the glow, then the books in the order of the light.”',
 portraitPlain: 'The clockmaker stares back, stern behind his spectacles. Ordinary lamplight hides more than it shows.',
 bookshelfPlaque: 'AMBER · COBALT · EMERALD · RUBY',
};
export const HINT_STEPS=[
 { id: 'drawer',test: (s)=>!s.flags.drawerOpen,text: 'The workbench has a drawer. Click it — a screwdriver is inside.' },
 { id: 'vent',test: (s)=>!s.flags.ventOpen,text: 'Use the screwdriver on the vent grille low on the vault wall.' },
 { id: 'cabinet',test: (s)=>!s.flags.cabinetOpen,text: 'The brass key fits the locked cabinet under the workbench. The letter inside explains everything.' },
 { id: 'clock',test: (s)=>!s.flags.clockSolved,text: '“She stopped at twenty-five past seven.” Drag the grandfather clock’s hands to 7:25.' },
 { id: 'fuse',test: (s)=>!s.flags.fuseIn,text: 'Take the spare fuse from the cabinet and fit it into the fuse box on the vault wall.' },
 { id: 'uv',test: (s)=>!s.flags.codeKnown,text: 'Select the UV torch and shine it on the clockmaker’s portrait in the window alcove.' },
 { id: 'code',test: (s)=>!s.flags.codeEntered,text: 'The portrait glows 4-1-9-3. Enter that on the powered keypad beside the vault door.' },
 { id: 'gear',test: (s)=>!s.flags.gearFitted,text: 'Fit the brass gear from the clock compartment into the hub of the vault wheel.' },
 { id: 'wheel',test: (s)=>!s.flags.doorOpen,text: 'Click the spoked wheel and turn it — the vault opens onto the dawn.' },
];export const SHOTS=['cover','clock','vault','escape'];
