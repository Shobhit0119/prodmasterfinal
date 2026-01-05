import { Injectable, signal, computed } from '@angular/core';
import { Bom, RawMaterial } from '../models';
import { INITIAL_BOMS, INITIAL_OBSOLETE_BOMS } from './initialbom-list';
import { RAW_MATERIALS } from './raw-materials';
import { jsPDF } from 'jspdf';

@Injectable({
  providedIn: 'root',
})
export class BomService {
  
  private boms = signal<Bom[]>(INITIAL_BOMS);

  
  public obsoleteBoms = signal<Bom[]>(INITIAL_OBSOLETE_BOMS);

  
  public rawMaterials = signal<RawMaterial[]>(RAW_MATERIALS);

  
  all = computed(() => this.boms());

 
  Oball = computed(() => this.obsoleteBoms());


  addBom(productId: string, rawMaterialIds: string[]): Bom {
    const newBom: Bom = {
      bomId: crypto.randomUUID(),
      productId,
      rawMaterialIds: Array.isArray(rawMaterialIds) ? [...rawMaterialIds] : [],
      bomVersion: 1,
      state: 'Active',
    };

    this.boms.set([...this.boms(), newBom]);
    console.log('Added BOM:', newBom);
    return newBom;
  }


  
 sameMaterials(a: string[] = [], b: string[] = []): boolean {
  if (a.length !== b.length) return false;        
  for (const id of a) {
    if (!b.includes(id)) return false;
  }
  return true;
}

  updateBomMaterials(bomId: string, newRawMaterialIds: string[]): void {
    const currentAll = this.boms();
    const target = currentAll.find(b => b.bomId === bomId);
    if (!target) return;


    
    if (this.sameMaterials(target.rawMaterialIds, newRawMaterialIds)) {
    return; 
    }

    const oldObsolete: Bom = { ...target, state: 'Obsolete' };
    this.obsoleteBoms.set([...this.obsoleteBoms(), oldObsolete]);

    // New latest
    const latest: Bom = {
      bomId: crypto.randomUUID(),
      productId: target.productId,
      rawMaterialIds: newRawMaterialIds,
      bomVersion: target.bomVersion + 1,
      state: target.state === 'Obsolete' ? 'Active' : target.state,
    };

    // Replace old with new
    const withoutOld = currentAll.filter(b => b.bomId !== bomId);
    this.boms.set([...withoutOld, latest]);
  }


getBomById(bomId: string): Bom | undefined {
  const id = String(bomId);
  const active = this.boms().find(b => b.bomId === id);
  if (active) return active;
  return this.obsoleteBoms().find(b => b.bomId === id);
}

  


downloadBomPdfById(bomId: string | number): void {
    const bom = this.getBomById(String(bomId));
    if (!bom) {
      console.error(`BOM not found: ${bomId}`);
      return;
    }

    // Build material name map
    const nameMap = new Map<string, string>();
    for (const m of this.rawMaterials()) {
      nameMap.set(String(m.rawMId), m.rawMName);
    }
    const getName = (id: string) => nameMap.get(String(id)) ?? id;

    // Create the PDF
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });

    const margin = 40;
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    let y = margin;

    // Title
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('BOM Details', margin, y);
    y += 26;

    // Meta
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(12);
    doc.text(`BOM ID: ${bom.bomId}`, margin, y); y += 18;
    doc.text(`Product ID: ${bom.productId}`, margin, y); y += 18;
    doc.text(`Version: ${bom.bomVersion}`, margin, y); y += 18;
    doc.text(`State: ${bom.state}`, margin, y); y += 24;

    // Raw materials header
    doc.setFont('Helvetica', 'bold');
    doc.text('Raw Materials:', margin, y);
    y += 18;
    doc.setFont('Helvetica', 'normal');

    // List with pagination
    const lineH = 16;
    for (const rmId of bom.rawMaterialIds) {
      const line = `• ${getName(rmId)} (${rmId})`;
      if (y + lineH > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += lineH;
    }

    // Trigger download directly
    const fileName = `BOM_${bom.bomId}.pdf`;
    doc.save(fileName);
  }


}
