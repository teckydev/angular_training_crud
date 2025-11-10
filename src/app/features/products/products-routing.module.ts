import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductsComponent } from './products.component';
import { ProductEditComponent } from './components/product-edit/product-edit.component';
import { ProductViewComponent } from './components/product-view/product-view.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductFormComponent } from './components/product-form/product-form.component';

const routes: Routes = [{ path: '', component: ProductListComponent },
  { path: 'add', component: ProductFormComponent },        // /products/add
  { path: 'edit/:id', component: ProductFormComponent },  // /products/edit/:id
  { path: 'view/:id', component: ProductViewComponent }   // /products/view/:id
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductsRoutingModule { }
