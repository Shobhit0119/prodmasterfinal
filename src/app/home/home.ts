import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Chart, ChartConfiguration, ChartType, registerables } from 'chart.js';
import { ManufacturingReport } from '../models/manufacturingReport.model';
import { NgFor } from '@angular/common';

Chart.register(...registerables); 
@Component({
  selector: 'app-home',
  imports: [NgFor],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  reports: ManufacturingReport[] = [];

  @ViewChild('efficiencyCanvas') efficiencyCanvas!: ElementRef<HTMLCanvasElement>; @ViewChild('defectCanvas') defectCanvas!: ElementRef<HTMLCanvasElement>; @ViewChild('complianceCanvas') complianceCanvas!: ElementRef<HTMLCanvasElement>; ngAfterViewInit() { this.renderCharts(); }
  
  summary = {
    total_work_orders: 0,
    avg_efficiency: 0,
    avg_defect_rate: 0,
    compliance_rate: 0
  };

  ngOnInit() {
    // Example data (replace with service call)
    this.reports = [
      {
        report_id: 1,
        plant_id: 'PLANT_A',
        report_type: 'Efficiency',
        from_date: '2025-12-01',
        to_date: '2025-12-31',
        total_work_orders: 120,
        efficiency_score: 85.5,
        defect_rate: 4.2,
        compliance_status: 'COMPLIANT',
        generated_by: 'System',
        generated_date: '2026-01-01T10:00:00'
      },
      {
        report_id: 2,
        plant_id: 'PLANT_B',
        report_type: 'Defect',
        from_date: '2025-12-01',
        to_date: '2025-12-31',
        total_work_orders: 95,
        efficiency_score: 78.3,
        defect_rate: 6.8,
        compliance_status: 'NON-COMPLIANT',
        generated_by: 'System',
        generated_date: '2026-01-01T10:05:00'
      }
    ];

    this.calculateSummary();
    this.renderCharts();
  }

  

  calculateSummary() {
    if (this.reports.length === 0) return;

    const totalWorkOrders = this.reports.reduce((sum, r) => sum + r.total_work_orders, 0);
    const avgEfficiency = this.reports.reduce((sum, r) => sum + r.efficiency_score, 0) / this.reports.length;
    const avgDefectRate = this.reports.reduce((sum, r) => sum + r.defect_rate, 0) / this.reports.length;
    const compliantCount = this.reports.filter(r => r.compliance_status === 'COMPLIANT').length;
    const complianceRate = (compliantCount / this.reports.length) * 100;

    this.summary = {
      total_work_orders: totalWorkOrders,
      avg_efficiency: Number(avgEfficiency.toFixed(2)),
      avg_defect_rate: Number(avgDefectRate.toFixed(2)),
      compliance_rate: Number(complianceRate.toFixed(2))
    };
  }

  renderCharts() {
    // Efficiency Chart
    new Chart('efficiencyChart', {
      type: 'line',
      data: {
        labels: this.reports.map(r => r.plant_id),
        datasets: [{
          label: 'Efficiency %',
          data: this.reports.map(r => r.efficiency_score),
          borderColor: '#007acc',
          fill: false
        }]
      }
    });

    // Defect Chart
    new Chart('defectChart', {
      type: 'bar',
      data: {
        labels: this.reports.map(r => r.plant_id),
        datasets: [{
          label: 'Defect Rate %',
          data: this.reports.map(r => r.defect_rate),
          backgroundColor: '#e74c3c'
        }]
      }
    });

    // Compliance Chart
    const compliantCount = this.reports.filter(r => r.compliance_status === 'COMPLIANT').length;
    const nonCompliantCount = this.reports.length - compliantCount;

    new Chart('complianceChart', {
      type: 'pie',
      data: {
        labels: ['Compliant', 'Non-Compliant'],
        datasets: [{
          data: [compliantCount, nonCompliantCount],
          backgroundColor: ['#2ecc71', '#e74c3c']
        }]
      }
    });
  }
}
