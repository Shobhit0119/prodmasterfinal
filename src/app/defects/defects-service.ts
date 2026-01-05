import { Injectable, signal } from '@angular/core';

export interface DefectModel {
  defectId: string;
  workOrderId: number;
  productId: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'inProgress' | 'resolved' | 'closed';
  createdAt: Date;
  deadline: Date;
  reportedBy: string;
  assignedTo: string;
  resolutionNotes: string;
  lastUpdated: Date;
}

@Injectable({
  providedIn: 'root',
})
export class DefectsService {

  private readonly _defects = signal<DefectModel[]>(
    [
      {
        defectId: "1",
        workOrderId: 101,
        productId: 'P-001',
        description: 'Paint peeling on surface',
        severity: 'medium',
        status: 'open',
        createdAt: new Date(2025, 11, 20, 9, 0),
        deadline: new Date(2025, 11, 25, 17, 0),
        reportedBy: 'QA_User1',
        assignedTo: 'Team A',
        resolutionNotes: '',
        lastUpdated: new Date(2025, 11, 20, 9, 0)
      },
      {
        defectId: "2",
        workOrderId: 102,
        productId: 'P-002',
        description: 'Incorrect wiring in assembly',
        severity: 'high',
        status: 'inProgress',
        createdAt: new Date(2025, 11, 18, 14, 30),
        deadline: new Date(2025, 11, 23, 17, 0),
        reportedBy: 'QA_User2',
        assignedTo: 'Team B',
        resolutionNotes: 'Technician assigned, parts ordered',
        lastUpdated: new Date(2025, 11, 21, 8, 15)
      },
      {
        defectId: "3",
        workOrderId: 103,
        productId: 'P-003',
        description: 'Packaging damaged during transit',
        severity: 'low',
        status: 'resolved',
        createdAt: new Date(2025, 11, 15, 10, 0),
        deadline: new Date(2025, 11, 20, 17, 0),
        reportedBy: 'Customer Support',
        assignedTo: 'Logistics Team',
        resolutionNotes: 'Replaced packaging, shipped new unit',
        lastUpdated: new Date(2025, 11, 19, 12, 45)
      }
    ]
  );

  // get defects list
  getDefects(){
    return this._defects;
  }

  // get defects by id
  getDefectById(id: string): DefectModel | undefined{
    return this._defects().find(d => d.defectId == id)
  }
}
