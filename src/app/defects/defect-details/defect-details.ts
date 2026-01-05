import { Component, OnInit } from '@angular/core';
import { QualityCheckInterface } from '../../models/qualityCheck.model';
import { ActivatedRoute } from '@angular/router';
import { QualityCheckStoreService } from '../../quality-check/quality-check-store.service';
import { CommonModule } from '@angular/common';
import { QualityCheckService } from '../../quality-check/quality-check-service';

@Component({
  selector: 'app-defect-details',
  imports: [CommonModule],
  templateUrl: './defect-details.html',
  styleUrl: './defect-details.css',
})
export class DefectDetails implements OnInit {
  qualityCheck?: QualityCheckInterface;

  constructor(
    private route: ActivatedRoute,
    private qualityCheckService: QualityCheckService
  ) {}

ngOnInit(): void {
  const idParam = this.route.snapshot.paramMap.get('id');
  if (idParam) {
     const id = idParam;
    this.qualityCheck = this.qualityCheckService.getQualityCheckById(id);
  }
}

}

