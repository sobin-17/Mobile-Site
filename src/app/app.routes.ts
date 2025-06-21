import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { DetailpageComponent } from './pages/detailpage/detailpage.component';
import { CartService } from './services/cart.service';
import { CartComponent } from './cart/cart.component';
import { OrdersComponent } from './orders/orders.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { OrderHistoryComponent } from './order-history/order-history.component';
import { PaymentComponent } from './payment/payment.component';
import { OrderConfirmationComponent } from './order-confirmation/order-confirmation.component';

import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { AuthGuard } from './auth.guard';

export const routes: Routes = [
    {path:'',component:HomeComponent},
    {path:'home',component:HomeComponent,canActivate:[AuthGuard]},
    {path:'product',component:HomeComponent,canActivate:[AuthGuard]},
    {path:'product/:id',component:DetailpageComponent},
    {path:'add-to-cart-btn',component:CartService,canActivate:[AuthGuard]},
    { path: 'cart', component: CartComponent ,canActivate:[AuthGuard]},
  { path: 'orders', component: OrdersComponent,canActivate:[AuthGuard] },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'order-history', component: OrderHistoryComponent},
  { path: 'payment', component: PaymentComponent },
  { path: 'order-confirmation', component: OrderConfirmationComponent },
  {
    path:'login',component:LoginComponent
  },
  {
    path:'signup',
    component:SignupComponent

}
  
  
  
  
];
