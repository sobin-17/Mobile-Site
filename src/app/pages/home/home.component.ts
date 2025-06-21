import { Component } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';


@Component({
  selector: 'app-home',
  imports: [CardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  product=[
   
    {
      id: 1,
      img: 'https://m.media-amazon.com/images/I/61iTWldZ9qL._AC_UF1000,1000_QL80_DpWeblab_.jpg',
      title: 'iPhone 13',
      description: 'Powerful A15 Bionic chip and advanced dual-camera system.',
      price: '₹69,900',
    },
    {
      id: 2,
      img: 'https://www.imagineonline.store/cdn/shop/files/iPhone_14_Purple_PDP_Image_Position-1A__WWEN.jpg?v=1692351735',
      title: 'iPhone 14',
      description: 'Super Retina XDR display and longer battery life.',
    },
    {
      id: 3,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlk5_aSPddWlr41T5XRVLwqeD1NFPFHgzNrA&s',
      title: 'iPhone 15 Pro',
      description: 'Titanium design with powerful A17 Pro chip.',
    },
    {
      id: 4,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlk5_aSPddWlr41T5XRVLwqeD1NFPFHgzNrA&s',
      title: 'iPhone 15 Pro',
      description: 'Titanium design with powerful A17 Pro chip.',
    },
    
  ]
  

}
