import { Component, OnInit } from '@angular/core';
import { QualityCheckInterface } from '../../models';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { QualityCheckService } from '../quality-check-service';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { Button } from '../../components/button/button';

@Component({
  selector: 'app-quality-check-details',
  imports: [NgIf, NgFor, NgClass, Button, RouterLink],
  templateUrl: './quality-check-details.html',
  styleUrl: './quality-check-details.css',
})
export class QualityCheckDetails implements OnInit{
qualityCheck?: QualityCheckInterface;

constructor(
  private route: ActivatedRoute,
  private qualityCheckService: QualityCheckService,
){}

ngOnInit(): void {
  const idParam = this.route.snapshot.paramMap.get('id');
  console.log(idParam, "IDQC")
  if(idParam){
    const id = idParam;
    this.qualityCheck = this.qualityCheckService.getQualityCheckById(id);
  }
}

}
