
import { Bom } from '../models'; // or your models path

export const INITIAL_BOMS: Bom[] = [
  // 01 Laptop Pro 15 — Active
  {
    bomId: 'BOM-001',
    productId: '01',
    rawMaterialIds: ['RM-001', 'RM-002', 'RM-003', 'RM-004', 'RM-005', 'RM-006', 'RM-007', 'RM-008', 'RM-009'],
    bomVersion: 1,
    state: 'Active'
  },

  // 02 Laptop Air 13 — Inactive → Obsolete BOM
  {
    bomId: 'BOM-002',
    productId: '02',
    rawMaterialIds: ['RM-001', 'RM-002', 'RM-003', 'RM-004', 'RM-005', 'RM-006', 'RM-007', 'RM-008', 'RM-010'],
    bomVersion: 1,
    state: 'Obsolete'
  },

  // 03 Gaming Mouse X — Active
  {
    bomId: 'BOM-003',
    productId: '03',
    rawMaterialIds: ['RM-020', 'RM-021', 'RM-025', 'RM-016'],
    bomVersion: 1,
    state: 'Active'
  },

  // 04 Mechanical Keyboard — Active
  {
    bomId: 'BOM-004',
    productId: '04',
    rawMaterialIds: ['RM-022', 'RM-023', 'RM-024', 'RM-025'],
    bomVersion: 1,
    state: 'Active'
  },

  // 05 Smartphone Z Ultra — Inactive → Obsolete BOM
  {
    bomId: 'BOM-005',
    productId: '05',
    rawMaterialIds: ['RM-011', 'RM-012', 'RM-013', 'RM-016', 'RM-014'],
    bomVersion: 1,
    state: 'Obsolete'
  },

  // 06 Smartphone Z Mini — Active
  {
    bomId: 'BOM-006',
    productId: '06',
    rawMaterialIds: ['RM-011', 'RM-012', 'RM-013', 'RM-016'],
    bomVersion: 1,
    state: 'Active'
  },

  // 07 Wireless Earbuds — Active
  {
    bomId: 'BOM-007',
    productId: '07',
    rawMaterialIds: ['RM-030', 'RM-031', 'RM-034', 'RM-016'],
    bomVersion: 1,
    state: 'Active'
  },

  // 08 Noise Cancelling Headphones — Inactive → Obsolete BOM
  {
    bomId: 'BOM-008',
    productId: '08',
    rawMaterialIds: ['RM-032', 'RM-033', 'RM-034', 'RM-035'],
    bomVersion: 1,
    state: 'Obsolete'
  },

  // 09 4K LED TV — Active
  {
    bomId: 'BOM-009',
    productId: '09',
    rawMaterialIds: ['RM-040', 'RM-041', 'RM-034', 'RM-025'],
    bomVersion: 1,
    state: 'Active'
  },

  // 10 Smart Refrigerator — Inactive → Obsolete BOM
  {
    bomId: 'BOM-010',
    productId: '10',
    rawMaterialIds: ['RM-042', 'RM-043', 'RM-025'],
    bomVersion: 1,
    state: 'Obsolete'
  },

  // 11 Air Conditioner Split — Active
  {
    bomId: 'BOM-011',
    productId: '11',
    rawMaterialIds: ['RM-044', 'RM-043', 'RM-025'],
    bomVersion: 1,
    state: 'Active'
  },

  // 12 Microwave Oven — Active
  {
    bomId: 'BOM-012',
    productId: '12',
    rawMaterialIds: ['RM-045', 'RM-025', 'RM-034'],
    bomVersion: 1,
    state: 'Active'
  },

  // 13 Gaming Console X — Inactive → Obsolete BOM
  {
    bomId: 'BOM-013',
    productId: '13',
    rawMaterialIds: ['RM-034', 'RM-016', 'RM-025'],
    bomVersion: 1,
    state: 'Obsolete'
  },

  // 14 Smartwatch Series 5 — Active
  {
    bomId: 'BOM-014',
    productId: '14',
    rawMaterialIds: ['RM-050', 'RM-051', 'RM-016'],
    bomVersion: 1,
    state: 'Active'
  },

  // 15 Fitness Tracker — Inactive → Obsolete BOM
  {
    bomId: 'BOM-015',
    productId: '15',
    rawMaterialIds: ['RM-052', 'RM-016', 'RM-025'],
    bomVersion: 1,
    state: 'Obsolete'
  },

  // 16 Bluetooth Speaker — Active
  {
    bomId: 'BOM-016',
    productId: '16',
    rawMaterialIds: ['RM-035', 'RM-034', 'RM-025'],
    bomVersion: 1,
    state: 'Active'
  },

  // 17 Portable Charger 20000mAh — Active
  {
    bomId: 'BOM-017',
    productId: '17',
    rawMaterialIds: ['RM-026', 'RM-025', 'RM-016'],
    bomVersion: 1,
    state: 'Active'
  },

  // 18 Drone Camera Pro — Inactive → Obsolete BOM
  {
    bomId: 'BOM-018',
    productId: '18',
    rawMaterialIds: ['RM-014', 'RM-016', 'RM-025'],
    bomVersion: 1,
    state: 'Obsolete'
  },

  // 19 Action Camera 4K — Active
  {
    bomId: 'BOM-019',
    productId: '19',
    rawMaterialIds: ['RM-014', 'RM-016', 'RM-025'],
    bomVersion: 1,
    state: 'Active'
  },

  // 20 VR Headset — Inactive → Obsolete BOM
  {
    bomId: 'BOM-020',
    productId: '20',
    rawMaterialIds: ['RM-015', 'RM-016', 'RM-025'],
    bomVersion: 1,
    state: 'Obsolete'
  },

  // 21 Smart Home Hub — Active
  {
    bomId: 'BOM-021',
    productId: '21',
    rawMaterialIds: ['RM-054', 'RM-025', 'RM-016'],
    bomVersion: 1,
    state: 'Active'
  },

  // 22 Smart Light Bulb — Active
  {
    bomId: 'BOM-022',
    productId: '22',
    rawMaterialIds: ['RM-053', 'RM-025'],
    bomVersion: 1,
    state: 'Active'
  },

  // 23 Robot Vacuum Cleaner — Inactive → Obsolete BOM
  {
    bomId: 'BOM-023',
    productId: '23',
    rawMaterialIds: ['RM-048', 'RM-025', 'RM-034'],
    bomVersion: 1,
    state: 'Obsolete'
  },

  // 24 Electric Kettle — Active
  {
    bomId: 'BOM-024',
    productId: '24',
    rawMaterialIds: ['RM-046', 'RM-025'],
    bomVersion: 1,
    state: 'Active'
  },

  // 25 Induction Cooktop — Inactive → Obsolete BOM
  {
    bomId: 'BOM-025',
    productId: '25',
    rawMaterialIds: ['RM-047', 'RM-025'],
    bomVersion: 1,
    state: 'Obsolete'
  },

  // 26 Gaming Chair — Active
  {
    bomId: 'BOM-026',
    productId: '26',
    rawMaterialIds: ['RM-060', 'RM-061', 'RM-063', 'RM-025'],
    bomVersion: 1,
    state: 'Active'
  },

  // 27 Office Desk — Inactive → Obsolete BOM
  {
    bomId: 'BOM-027',
    productId: '27',
    rawMaterialIds: ['RM-062', 'RM-063'],
    bomVersion: 1,
    state: 'Obsolete'
  },

  // 28 Ergonomic Monitor Stand — Active
  {
    bomId: 'BOM-028',
    productId: '28',
    rawMaterialIds: ['RM-028', 'RM-024', 'RM-025'],
    bomVersion: 1,
    state: 'Active'
  },

  // 29 External Hard Drive 1TB — Active
  {
    bomId: 'BOM-029',
    productId: '29',
    rawMaterialIds: ['RM-027', 'RM-025'],
    bomVersion: 1,
    state: 'Active'
  },

  // 30 SSD 512GB — Inactive → Obsolete BOM
  {
    bomId: 'BOM-030',
    productId: '30',
    rawMaterialIds: ['RM-004', 'RM-070'], // RM-070 not in your provided list; replace with RM-004 only if you want to strictly cap at RM-035
    bomVersion: 1,
    state: 'Obsolete'
  }
];



export const INITIAL_OBSOLETE_BOMS: Bom[] = [
  // Product 01 — at least 10 obsolete BOMs, each with a unique raw material set
  {
    bomId: 'BOM-001-OBS-001',
    productId: '01',
    rawMaterialIds: ['RM-001', 'RM-003', 'RM-005', 'RM-007', 'RM-009'],
    bomVersion: 1,
    state: 'Obsolete',
  },
  {
    bomId: 'BOM-001-OBS-002',
    productId: '01',
    rawMaterialIds: ['RM-002', 'RM-004', 'RM-006', 'RM-008', 'RM-010', 'RM-012'],
    bomVersion: 2,
    state: 'Obsolete',
  },
  {
    bomId: 'BOM-001-OBS-003',
    productId: '01',
    rawMaterialIds: ['RM-011', 'RM-013', 'RM-015', 'RM-017'],
    bomVersion: 3,
    state: 'Obsolete',
  },
  {
    bomId: 'BOM-001-OBS-004',
    productId: '01',
    rawMaterialIds: ['RM-002', 'RM-003', 'RM-009', 'RM-014', 'RM-018'],
    bomVersion: 4,
    state: 'Obsolete',
  },
  {
    bomId: 'BOM-001-OBS-005',
    productId: '01',
    rawMaterialIds: ['RM-005', 'RM-006', 'RM-011', 'RM-016', 'RM-019'],
    bomVersion: 5,
    state: 'Obsolete',
  },
  {
    bomId: 'BOM-001-OBS-006',
    productId: '01',
    rawMaterialIds: ['RM-001', 'RM-004', 'RM-007', 'RM-012', 'RM-017', 'RM-020'],
    bomVersion: 6,
    state: 'Obsolete',
  },
  {
    bomId: 'BOM-001-OBS-007',
    productId: '01',
    rawMaterialIds: ['RM-003', 'RM-008', 'RM-010', 'RM-013', 'RM-015'],
    bomVersion: 7,
    state: 'Obsolete',
  },
  {
    bomId: 'BOM-001-OBS-008',
    productId: '01',
    rawMaterialIds: ['RM-002', 'RM-005', 'RM-009', 'RM-016'],
    bomVersion: 8,
    state: 'Obsolete',
  },
  {
    bomId: 'BOM-001-OBS-009',
    productId: '01',
    rawMaterialIds: ['RM-004', 'RM-006', 'RM-010', 'RM-014', 'RM-018', 'RM-019'],
    bomVersion: 9,
    state: 'Obsolete',
  },
  {
    bomId: 'BOM-001-OBS-010',
    productId: '01',
    rawMaterialIds: ['RM-001', 'RM-008', 'RM-011', 'RM-015', 'RM-020'],
    bomVersion: 10,
    state: 'Obsolete',
  },
  {
    bomId: 'BOM-001-OBS-011',
    productId: '01',
    rawMaterialIds: ['RM-003', 'RM-007', 'RM-012', 'RM-013', 'RM-017'],
    bomVersion: 11,
    state: 'Obsolete',
  },
  {
    bomId: 'BOM-001-OBS-012',
    productId: '01',
    rawMaterialIds: ['RM-002', 'RM-004', 'RM-009', 'RM-011', 'RM-016', 'RM-020'],
    bomVersion: 12,
    state: 'Obsolete',
  },
];
