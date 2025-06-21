import { Component } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { routes } from '../../app.routes';
import { OrderService } from '../../services/order.service';



@Component({
  selector: 'app-detailpage',
  imports: [CommonModule],
  templateUrl: './detailpage.component.html',
  styleUrl: './detailpage.component.css'
})
export class DetailpageComponent {
  isSidePanelVisible:boolean=false;
  
  openSidePanel(){
    this.isSidePanelVisible=true;
  }
  closeSidePanel(){
    this.isSidePanelVisible=false;
  }
  selectedData:any
  product=[
    {
      id: 1,
      img: 'https://m.media-amazon.com/images/I/61iTWldZ9qL._AC_UF1000,1000_QL80_DpWeblab_.jpg',
      title: 'iPhone 13',
      description: 'Powerful A15 Bionic chip and advanced dual-camera system.',
      price: '₹69,900',
      specifications: {
        mobileCategory: {
          type: 'iOS Smartphone',
          design: 'Touch'
        },
        manufacturer: {
          brand: 'Apple',
          series: 'iPhone 13',
          model: 'A2633 / A2482 / A2631 / A2634 / A2635'
        },
        dimensions: {
          cm: '14.67 x 7.15 x 0.77',
          weight: '174 g',
          inches: '5.78 x 2.81 x 0.30'
        },
        launch: {
          announced: '2021, September 14',
          released: '2021, September 24'
        },
        display: {
          type: 'Super Retina XDR OLED, HDR10, Dolby Vision',
          size: '6.1 inches (~86% screen-to-body)',
          resolution: '1170 x 2532 pixels (~460 ppi)',
          protection: 'Ceramic Shield glass'
        },
        os: 'iOS 15 (upgradable to iOS 18.5)',
        chipset: 'Apple A15 Bionic (5 nm)',
        memory: '128GB/256GB/512GB, 4GB RAM (NVMe)',
        mainCamera: '12 MP wide + 12 MP ultrawide',
        selfieCamera: '12 MP + SL 3D',
        battery: 'Li-Ion 3240 mAh, MagSafe 15W, PD 50% in 30min',
        colors: 'Starlight, Midnight, Blue, Pink, Red, Green',
        price: '₹43,900 '
      }
    },
    {
      id: 2,
      img: 'https://www.imagineonline.store/cdn/shop/files/iPhone_14_Purple_PDP_Image_Position-1A__WWEN.jpg?v=1692351735',
      title: 'iPhone 14',
      description: 'Super Retina XDR display and longer battery life.',
      price: '₹69,900',
      specifications: {
        mobileCategory: {
          type: 'iOS Smartphone',
          design: 'Touch'
        },
        manufacturer: {
          brand: 'Apple',
          series: 'iPhone 13',
          model: 'A2633 / A2482 / A2631 / A2634 / A2635'
        },
        dimensions: {
          cm: '14.67 x 7.15 x 0.77',
          weight: '174 g',
          inches: '5.78 x 2.81 x 0.30'
        },
        launch: {
          announced: '2021, September 14',
          released: '2021, September 24'
        },
        display: {
          type: 'Super Retina XDR OLED, HDR10, Dolby Vision',
          size: '6.1 inches (~86% screen-to-body)',
          resolution: '1170 x 2532 pixels (~460 ppi)',
          protection: 'Ceramic Shield glass'
        },
        os: 'iOS 15 (upgradable to iOS 18.5)',
        chipset: 'Apple A15 Bionic (5 nm)',
        memory: '128GB/256GB/512GB, 4GB RAM (NVMe)',
        mainCamera: '12 MP wide + 12 MP ultrawide',
        selfieCamera: '12 MP + SL 3D',
        battery: 'Li-Ion 3240 mAh, MagSafe 15W, PD 50% in 30min',
        colors: 'Starlight, Midnight, Blue, Pink, Red, Green',
        price: '₹43,900 '
      }
    },
    {
      id: 3,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlk5_aSPddWlr41T5XRVLwqeD1NFPFHgzNrA&s',
      title: 'iPhone 15 Pro',
      description: 'Titanium design with powerful A17 Pro chip.',
      
    },
  ];
  constructor(private route:ActivatedRoute ,private cartService:CartService,private orderService:OrderService,private router:Router){
  }


  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id']; // '+' converts string to number
      this.selectedData = this.product.find(item => item.id === id);
      console.log('Selected product:',this.selectedData)
    });
  }
  addToCart(product: any) {
    this.cartService.add(product);
    alert('Added to cart!');
  }
  
  
  buyNow(product: any) {
    this.orderService.placeOrder(product);
    this.router.navigate(['/payment'],{ state: { product: this.selectedData } });
  }
  

}
