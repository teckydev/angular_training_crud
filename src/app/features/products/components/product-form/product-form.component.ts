import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from 'src/app/service/product.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
product: any = { name: '', price: 0, description: '', image: '' };
  isEdit = false;
  id!: number;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      this.isEdit = true;
      this.productService.getById(this.id).subscribe(data => (this.product = data));
    }
  }

  onSubmit(): void {
    if (this.isEdit) {
      this.productService.update(this.id, this.product).subscribe(() => {
        alert('Product updated successfully!');
        this.router.navigate(['/products']);
      });
    } else {
      this.productService.add(this.product).subscribe(() => {
        alert('Product added successfully!');
        this.router.navigate(['/products']);
      });
    }
  }
}
