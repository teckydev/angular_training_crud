import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/model/product.model';
import { ProductService } from 'src/app/service/product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
 products: Product[] = [];
  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts()
  }
loadProducts(): void {
    this.productService.getAll().subscribe({
      next: (data) => {this.products = data
        console.log(data)
      },
      error: (err) => console.error('Error loading products', err)
    });
  }
  deleteProduct(id:any){
    
  }
}
