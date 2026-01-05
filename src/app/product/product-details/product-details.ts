import { Component, OnInit } from '@angular/core';
import { Product } from '../../models';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../product-service';
import { NgIf } from '@angular/common';
import { Button } from "../../components/button/button";
import { BomDetailsComponent } from '../../bom.component/bom-details-component/bom-details-component';
import { BomComponent } from "../../bom.component/bom.component";

@Component({
  selector: 'app-product-details',
  imports: [NgIf, Button, BomDetailsComponent],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
product?: Product;
showBomDetails = false; 
toggleBomDetails() { 
  this.showBomDetails = !this.showBomDetails; 
}

constructor(
  private route: ActivatedRoute,
  private productService: ProductService
){}

ngOnInit(): void {
  const idParam = this.route.snapshot.paramMap.get('id');
  if(idParam){
    const id = idParam;
    this.product = this.productService.getProductById(id);
  }
}
}
