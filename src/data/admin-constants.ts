// Admin Product Management Constants
// Centralized definitions for categories, brands, and stock statuses

export const CATEGORIES = [
  { value: 'aerator-set', label: 'Aerator Set', group: 'Aerators' },
  { value: 'motor', label: 'Motor', group: 'Motors' },
  { value: 'worm-gearbox', label: 'Worm Gearbox', group: 'Gearboxes' },
  { value: 'bevel-gearbox', label: 'Bevel Gearbox', group: 'Gearboxes' },
  { value: 'long-arm-gearbox', label: 'Long Arm Gearbox', group: 'Long Arm' },
  { value: 'long-arm-spare', label: 'Long Arm Spare', group: 'Long Arm' },
  { value: 'kit-box', label: 'Kit Box', group: 'Spares' },
  { value: 'rod', label: 'Rod', group: 'Spares' },
  { value: 'frame', label: 'Frame', group: 'Spares' },
  { value: 'fan', label: 'Fan', group: 'Spares' },
  { value: 'float', label: 'Float', group: 'Spares' },
  { value: 'motor-cover', label: 'Motor Cover', group: 'Spares' },
  { value: 'warranty', label: 'Warranty', group: 'Other' },
] as const;

export const CATEGORY_GROUPS: { group: string; categories: string[] }[] = [
  { group: 'Aerators', categories: ['aerator-set'] },
  { group: 'Motors', categories: ['motor'] },
  { group: 'Gearboxes', categories: ['worm-gearbox', 'bevel-gearbox'] },
  { group: 'Long Arm', categories: ['long-arm-gearbox', 'long-arm-spare'] },
  { group: 'Spares', categories: ['kit-box', 'rod', 'frame', 'fan', 'float', 'motor-cover'] },
  { group: 'Other', categories: ['warranty'] },
];

export const BRANDS = [
  { value: 'aqualion', label: 'Aqua Lion', color: '#FFCE47', bgClass: 'bg-amber-100 text-amber-800' },
  { value: 'seaboss', label: 'Sea Boss', color: '#4ED7F1', bgClass: 'bg-sky-100 text-sky-800' },
  { value: 'custom', label: 'Custom', color: '#A855F7', bgClass: 'bg-purple-100 text-purple-800' },
] as const;

export const STOCK_STATUSES = [
  { value: 'in-stock', label: 'In Stock', color: 'text-green-600', bg: 'bg-green-50' },
  { value: 'limited', label: 'Limited Stock', color: 'text-amber-600', bg: 'bg-amber-50' },
  { value: 'out-of-stock', label: 'Out of Stock', color: 'text-red-600', bg: 'bg-red-50' },
] as const;

export const AERATOR_PADDLE_CATEGORIES = [
  { value: '2HP', label: '2 Paddle' },
  { value: '4HP', label: '4 Paddle' },
  { value: '6HP', label: '6 Paddle' },
  { value: '8HP', label: '8 Paddle' },
] as const;

export const AERATOR_HP_CATEGORIES = AERATOR_PADDLE_CATEGORIES;

export const AERATOR_PHASES = [
  { value: 'Three Phase', label: 'Three Phase' },
  { value: 'Single Phase', label: 'Single Phase' },
] as const;

// Category filter groups for the admin product list
export const CATEGORY_FILTERS = [
  { id: 'all', label: 'All', categories: [] as string[] },
  { id: 'aerators', label: 'Aerators', categories: ['aerator-set', 'aerators'] },
  { id: 'motors', label: 'Motors', categories: ['motor', 'motors'] },
  { id: 'gearboxes', label: 'Gearboxes', categories: ['gearbox', 'gearboxes', 'worm-gearbox', 'bevel-gearbox', 'long-arm-gearbox'] },
  { id: 'spares', label: 'Spares', categories: ['spares', 'spare', 'kit-box', 'rod', 'frame', 'fan', 'float', 'motor-cover', 'long-arm-spare'] },
  { id: 'long-arm', label: 'Long Arm', categories: ['long-arm', 'long-arm-gearbox', 'long-arm-spare'] },
];

export const AERATOR_SPEC_KEYS: string[] = [
  'Product Name',
  'Model number',
  'Paddle Category',
  'Motor Phase',
  'Motor Type',
  'Motor Power (HP)',
  'Power Rate',
  'Voltage',
  'Frequency',
  'Power Source',
  'Power Consumption',
  'Gear Box Type',
  'Gear Box RPM',
  'Gear Box & Motor material',
  'No. of Paddle',
  'Fan Weight',
  'Float Weight',
  'Frame Weight',
  'Total Set Weight',
  'Dome Type',
  'Float & Dome Color',
  'Fan & Float Material',
  'Frame & Rod Material',
  'Type of Aerator',
  'Treatment Technique',
  'Automation Grade',
  'Usage / Application',
  'Water Depth Suitable',
  'Pond Coverage',
  'Visible Flow',
  'Effective Flow / Circulation Range',
  'Oxygen Generation (Real)',
  'Maintenance',
  'Installation Services Available',
  'Country of Origin',
];

export const AERATOR_SPEC_LEGACY_KEY_ALIASES: Record<string, string[]> = {
  'Paddle Category': ['hp category'],
  'Dome Type': ['dom type'],
  'Motor Power (HP)': ['motor power', 'motor power(hp)'],
  'No. of Paddle': ['no of paddle'],
  'Float & Dome Color': ['float and dom color', 'float & dome color'],
  'Usage / Application': ['usage application'],
  'Fan & Float Material': ['fan and float material'],
  'Frame & Rod Material': ['frame and rod material'],
  'Oxygen Generation (Real)': ['oxygen generation real', 'oxygen generation'],
  'Gear Box & Motor material': ['gear box and motor material'],
  'Effective Flow / Circulation Range': ['effective flow circulation range', 'circulation range'],
  'Maintenance': ['maintenance'],
};

export const AERATOR_SPEC_EXAMPLES: Record<string, string> = {
  'Product Name': 'SEA BOSS 2HP 4 PADDLE WHEEL AERATOR',
  'Model number': 'SB - HV 14 W',
  'Paddle Category': '4 Paddle Aerators',
  'Motor Phase': 'Three Phase',
  'Motor Type': '2 HP HEAVY DUTY MOTOR',
  'Motor Power (HP)': '2 HP',
  'Power Rate': '2 / 1.5 Kw',
  'Voltage': '415 V',
  'Frequency': '50 Hz',
  'Power Source': 'Electricity',
  'Power Consumption': '2.0 – 2.2 Units / Hour',
  'Gear Box Type': 'A2 Worm',
  'Gear Box RPM': '105 RPM',
  'Gear Box & Motor material': 'Cast Iron Body & Powder coated',
  'No. of Paddle': '4',
  'Fan Weight': '1.8-2 Kg',
  'Float Weight': '6.2 Kg',
  'Frame Weight': '7.3 Kg',
  'Total Set Weight': '93 Kg (Approx)',
  'Dome Type': 'HDPE (Side Grip Dome)',
  'Float & Dome Color': 'Blue',
  'Fan & Float Material': 'Virgin PP & Virgin HDPE + UV',
  'Frame & Rod Material': 'Stainless steel 202',
  'Type of Aerator': 'Surface Floating Paddle Wheel Aerator',
  'Treatment Technique': 'Aeration system',
  'Automation Grade': 'Automatic',
  'Usage / Application': 'Shrimp Farming, Fish Farming, Pond Aeration',
  'Water Depth Suitable': '3 – 5 Feet',
  'Pond Coverage': '0.75 – 1 acre',
  'Visible Flow': '25 – 27 meters',
  'Effective Flow / Circulation Range': 'Upto 30 meters',
  'Oxygen Generation (Real)': '2.5- 2.8 kg O₂ / Hour',
  'Maintenance': 'High cost',
  'Installation Services Available': 'No',
  'Country of Origin': 'Made in India',
};

// Spec templates — pre-fill common spec keys based on category
export const SPEC_TEMPLATES: Record<string, string[]> = {
  'aerator-set': AERATOR_SPEC_KEYS,
  'aerators': AERATOR_SPEC_KEYS,
  'motor': [
    'Power (HP/KW)', 'Frame', 'Voltage', 'Speed', 'Insulation',
    'Motor Body', 'Efficiency', 'IP Rating', 'Phase', 'Frequency', 'Duty',
  ],
  'worm-gearbox': [
    'Type', 'Application', 'Ratio', 'Input Speed', 'Output Speed',
    'Housing Material', 'Worm Wheel', 'Worm Shaft', 'Bearings',
    'Oil Capacity', 'Weight', 'Mounting',
  ],
  'bevel-gearbox': [
    'RPM', 'Gear Type', 'Body', 'Protection', 'Shaft OD',
    'Shaft Material', 'Color', 'Bearing Sizes',
  ],
  'long-arm-gearbox': [
    'Model', 'RPM', 'Type', 'Brand', 'Application',
  ],
  'float': [
    'Material', 'Weight', 'Color', 'Length', 'Width', 'Height', 'Type',
  ],
  'frame': [
    'Material', 'Weight', 'Compatibility', 'Application', 'Thickness',
  ],
  'rod': [
    'Material', 'Weight', 'Thickness', 'Diameter', 'Length', 'Finish', 'Compatibility',
  ],
  'fan': [
    'Material', 'Weight', 'Color', 'Bush', 'Type',
  ],
  'kit-box': [
    'HV Bush Stand', 'Joint Rubber', 'Glands & Bolts', 'SS Bolt, Nut & Washer',
  ],
  'motor-cover': [
    'Type', 'Material', 'Compatibility', 'Water Resistance', 'Color', 'Ventilation', 'Life Span',
  ],
};

export const AERATOR_FEATURE_TEMPLATE: string[] = [
  'A2 WORM GEARBOX – Engineered for smooth, controlled power transmission with a consistent 105 RPM output, delivering reliable, low-noise performance and dependable operation for demanding aquaculture applications',
  'Sea Boss Powerful 2HP Motor: Reliable power delivery engineered for consistent pond aeration performance.',
  'Heavy-Duty SS 202 Frame: Robust 7.3 KG stainless steel construction designed for strength, stability, and durability',
  'Efficient 4-Paddle Wheel System: Designed for effective water circulation and enhanced oxygen transfer in aquaculture ponds.',
  'UV-Stabilized HDPE Floats Manufactured with UV additives to help protect against prolonged sunlight exposure, reduce material degradation, and support long-lasting durability in outdoor aquaculture environments.',
];

// Feature templates — pre-fill common marketing / key highlight bullet points
export const FEATURE_TEMPLATES: Record<string, string[]> = {
  'aerator-set': AERATOR_FEATURE_TEMPLATE,
  'aerators': AERATOR_FEATURE_TEMPLATE,
  'motor': [
    '100% Pure Copper Winding for Maximum Electrical Efficiency',
    'ISO 9001 Certified Industrial Continuous Duty Motor',
    'High Starting Torque & Thermal Overload Protection',
    'Cast Iron Rigid Body with Anti-Corrosion Protective Coating',
    'IP55 Ingress Protection against Water Splash and Dust'
  ],
  'worm-gearbox': [
    'Heavy-Duty Cast Iron Housing for Maximum Durability',
    'Precision Phosphorus Bronze Worm Wheel & Hardened Steel Shaft',
    'Smooth Low-Noise Power Transmission with 105 RPM Output',
    'Factory Tested Leak-Proof Seals with EP 140 Synthetic Oil Capacity',
    'Designed for 24/7 Continuous Pond Aeration Operations'
  ],
  'bevel-gearbox': [
    'High-Efficiency Bevel Gear Drive with Reduced Power Loss',
    'Rugged Cast Iron / Nylon Composite Housing with Powder Coating',
    'Precision Machined Bevel Gears for Heavy Duty 2HP & 3HP Aerators',
    'Stainless Steel Drive Shafts & High-Precision Bearings'
  ],
  'long-arm-gearbox': [
    'Specially Engineered for Deep Pond Long-Arm Aeration Systems',
    'Heavy Torque Multiplication with Vibration-Dampened Gears',
    'Extended Operating Life in High Salinity Aquaculture Environments'
  ],
  'float': [
    'Manufactured from 100% Virgin HDPE with UV Stabilizers',
    'Seamless One-Piece Blow Molded Construction Prevents Water Ingress',
    'High Buoyancy & Pond Stability in Heavy Wind and Wave Conditions'
  ],
  'fan': [
    'Engineered 8-Spline Impeller Fan Blades for Maximum Aeration Spray',
    'Virgin PP Material with Heavy Brass Bush Insert',
    'High Water Displacement with Low Power Drag on Motor'
  ],
  'spares': [
    'Genuine OEM Replacement Component from Karthik Traders',
    'Direct Factory Fitment for Standard Indian & Imported Aerator Sets',
    'Corrosion Resistant Finish for Prolonged Pond Immersion'
  ]
};

export interface ComponentTemplateRow {
  item: string;
  spec: string;
  quantity: string;
}

export const AERATOR_COMPONENT_TEMPLATE: ComponentTemplateRow[] = [
  { item: 'MOTOR', spec: 'SEA BOSS 2HP 3 PHASE HEAVY DUTY', quantity: '1' },
  { item: 'GEAR BOX', spec: 'SEA BOSS A2 WORM (105 RPM)', quantity: '1' },
  { item: "FLOAT'S", spec: 'VIRGIN HDPE + UV (6.2 KG)', quantity: '3' },
  { item: 'MOTOR COVER / DOME', spec: 'HDPE DOME', quantity: '1' },
  { item: "MOULDING FAN'S", spec: "VIRGIN PPCP FAN'S", quantity: '4' },
  { item: 'STAINLESS STEEL FRAME', spec: 'SS 202 (7.3 KG)', quantity: '1' },
  { item: "STAINLESS-STEEL FAN ROD'S", spec: 'SS 202', quantity: '2' },
  { item: 'KITBOX', spec: 'SS BOLT & NUTS & WASHERS, PVC JOINT RUBBERS, 28 & 25 GLANDS, NYLON ROLL BUSH STAND', quantity: '1' },
  { item: 'WARRANTY', spec: '6 + 6 MONTHS', quantity: '' },
];

export const COMPONENT_TEMPLATES: Record<string, ComponentTemplateRow[]> = {
  'aerator-set': AERATOR_COMPONENT_TEMPLATE,
  'aerators': AERATOR_COMPONENT_TEMPLATE,
};

export type CategoryValue = typeof CATEGORIES[number]['value'];
export type BrandValue = typeof BRANDS[number]['value'];
