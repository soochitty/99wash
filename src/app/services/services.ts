import { Component, ViewChild } from '@angular/core';
import { BookPickUpForm } from '../shared/book-pick-up-form/book-pick-up-form';

@Component({
  selector: 'app-services',
  standalone: false,
  templateUrl: './services.html',
  styleUrl: './services.css'
})


  
export class Services {

  @ViewChild(BookPickUpForm)
  bookPickupForm!: BookPickUpForm; 
  
services = [
  { icon: 'bi bi-iron', title: 'Steam Iron', price: 'Starts @ ₹29/per pc' },
  { icon: 'bi bi-basket', title: 'Wash & Fold', price: '₹99/Kg' },
  { icon: 'bi bi-iron', title: 'Wash & Iron', price: '₹149/Kg' },
  { icon: 'bi bi-iron', title: 'Shoe Laundry', price: 'Starts @ ₹299' }
];

mensClothes = [
  { name: 'Shirts', price: '₹99 / ₹19' },
  { name: 'Premium Shirts', price: '₹149 / ₹49' },
  { name: 'T-Shirts', price: '₹99 / ₹19' },
  { name: 'Pants', price: '₹99 / ₹19' },
  { name: 'Joggers', price: '₹99 / ₹19' },
  { name: 'Jeans', price: '₹99 / ₹19' },
  { name: 'Shorts', price: '₹99 / ₹19' },
  { name: 'Kurta (S,M,L)', price: '₹99,₹149,₹199 / ₹49,79,99' },
  { name: 'Pyjama', price: '₹99 / ₹19' },
  { name: 'Designer Kurta', price: '₹199 / ₹79' },
  { name: 'Lungis/Dhotis', price: '₹99 / ₹39' },
  { name: 'Sweatshirt', price: '₹149,199 / ₹49,79' },
  { name: 'Hoodie', price: '₹149,199 / ₹49,79' },
  { name: 'Waistcoat', price: '₹149 / ₹49' },
  { name: 'Sweater', price: '₹149,199,249 / ₹49,79' },
  { name: 'Jacket', price: '₹199,249 / ₹49,99' },
  { name: 'Jacket (Heavy)', price: '₹299,349 / ₹99,149' },
  { name: 'Blazer', price: '₹299/349 / ₹99/149' },
  { name: 'Suit 2 Piece', price: '₹349' },
  { name: 'Suit 3 Piece', price: '₹449' },
  { name: 'Sherwani', price: '₹299,399,449 / ₹99,149' },
  { name: 'Designer Sherwani', price: '₹399,499,599 / ₹149' },
  { name: 'Winter Jacket', price: '₹299,349 / ₹99,149' },
  { name: 'Leather Jacket', price: '₹399,499,599' },
  { name: 'Kids Wear', price: '₹99 / ₹19' },
  { name: 'Tie', price: '₹99 / ₹19' },
  { name: 'Mufflers', price: '₹99 / ₹19' },
  { name: 'Cap', price: '₹99' },
  { name: 'Hand Gloves', price: '₹99 / ₹19' },
  // Shirt variants
  { name: 'Shirt with Starch', price: '₹149/₹49' },
  { name: 'Denim Shirt', price: '₹149/₹49' },

  // T-shirt variants
  { name: 'Full Sleeve T-Shirt', price: '₹149/₹39' },

  // Bottom wear
  { name: 'Cargo Pant', price: '₹99/₹19' },
  { name: 'Track Pant', price: '₹99/₹19' },
  // Kurta variants
  { name: 'Short Kurta', price: '₹99/₹49' },
  { name: 'Pathani', price: '₹199/₹79' },

  // Suit and traditional wear
  { name: 'Jodhpuri Suit', price: '₹399,499,599/₹99,149,199' },
  // Accessories
  { name: 'Socks Pair', price: '₹49' },
  { name: 'Undergarment', price: '₹49' },
  { name: 'Napkin', price: '₹49' },
  { name: 'Puffer Gloves', price: '₹99' },
  { name: 'Lohi / Pashmina Shawl', price: '₹149/₹199' },
  { name: 'Backpack', price: '₹299,399,499' }
];

womensClothes = [
  { name: 'Shirts/T-shirts', price: '₹99 / ₹19' },
  { name: 'Blouses', price: '₹99 / ₹29' },
  { name: 'Designer Blouses', price: '₹149,199 / ₹49,99' },
  { name: 'Trousers', price: '₹99 / ₹19' },
  { name: 'Legging', price: '₹99 / ₹19' },
  { name: 'Jeans', price: '₹99 / ₹19' },
  { name: 'Pyjama', price: '₹99 / ₹19' },
  { name: 'Kurta plain', price: '₹99 / ₹49' },
  { name: 'Kurti', price: '₹99/149 / ₹49/79' },
  { name: 'Kurta Heavy', price: '₹199/249 / ₹79/99' },
  { name: 'Designer Kurta', price: '₹249,299 / ₹99,149' },
  { name: 'Shorts/Skirts', price: '₹99,149 / ₹49,79' },
  { name: 'Long Skirts', price: '₹149,199,249 / ₹49,79,99' },
  { name: 'Palazo', price: '₹99 / ₹39' },
  { name: 'Shrug', price: '₹149 / ₹49' },
  { name: 'Patticoat', price: '₹99 / ₹39' },
  { name: 'Dupatta', price: '₹99 / ₹39' },
  { name: 'Dupatta Heavy', price: '₹149 / ₹49' },
  { name: 'Scarf', price: '₹99 / ₹39' },
  { name: 'Shawl', price: '₹199,299 / ₹79,99' },
  { name: 'Night Gowns', price: '₹99 / ₹49' },
  { name: 'Gowns', price: '₹399 / ₹99' },
  { name: 'Designer Gowns', price: '₹599,699,799 / ₹149,199' },
  { name: 'One Piece', price: '₹99,149 / ₹49,79' },
  { name: 'One Piece (Heavy)', price: '₹199,249 / ₹79,99' },
  { name: 'Sweater', price: '₹99,149,199 / ₹49,79,99' },
   { name: 'Hoodie', price: '₹149,199 / ₹49,79' },
  { name: 'Jumpsuit', price: '₹199,249 / ₹79,99' },
  { name: 'Blazer', price: '₹299/349 / ₹99/149' },
  { name: 'Leather Pant', price: '₹199 ' },
  { name: 'Overcoat', price: '₹399 / ₹99' },
  { name: 'Saree', price: '₹299,349 / ₹99,149' },
  { name: 'Designer Saree', price: '₹349,399,449 / ₹149' },
  { name: 'Designer Saree (Heavy)', price: '₹399,499,599 / ₹199' },
  { name: 'Gaghra', price: '₹399,499 / ₹199,249' },
  { name: 'Designer Gaghra', price: '₹499,599,699 / ₹399' },
  { name: 'Designer Gaghra (Heavy)', price: '₹799,999,1199 / ₹499' },
  { name: 'Anarkali', price: '₹199,249 / ₹99' },
  { name: 'Designer Anarkali', price: '₹299,399,499 / ₹149,199' },
  { name: 'Vest', price: '₹49,99 / ₹19,49' },

  { name: 'Backpack', price: '299,399,499' },
    // Bags and accessories
  { name: 'Handbag', price: '₹299,399,499' },
  { name: 'Leather Handbag', price: '₹499,599,699' },
  { name: 'Leather Belt', price: '149' }
];


houseHold  = [
  { name: 'Napkin/Handtowel', price: '₹49' },
  { name: 'Pillow Cover (S/M/L)', price: '₹49/₹59/₹69' },
  { name: 'Cusion Cover (S/M/L)', price: '₹49/₹59/₹69' },
  { name: 'Doormat', price: '₹99' },
  { name: 'Bath Towel (S/L)', price: '₹99/₹149' },
  { name: 'Hand Gloves', price: '₹99' },
  { name: 'Cap', price: '₹99' },
  { name: 'Bathrobe', price: '₹149' },
  { name: 'Single Bedsheet', price: '₹149' },
  { name: 'Double Bedsheet', price: '₹199' },
  { name: 'Fitted Sheet (S/L)', price: '₹199/₹299' },
  { name: 'Blanket/Quilt Single', price: '₹299' },
  { name: 'Blanket/Quilt Double', price: '₹399' },
  { name: 'Soft Toys (small)', price: '₹99' },
  { name: 'Soft Toys (medium)', price: '₹199' },
  { name: 'Soft Toys (large)', price: '₹299' },
  { name: 'Soft Toys (extra large)', price: '₹499' },
  { name: 'Bed Cover Single', price: '₹199' },
  { name: 'Bed Cover Double', price: '₹299' },
  { name: 'Pillow', price: '₹199' },
  { name: 'Cushion (small)', price: '₹199' },
  { name: 'Cushion (medium)', price: '₹299' },
  { name: 'Cushion (large)', price: '₹399' },
  { name: 'Curtains (Single Layer)', price: '₹20/sq ft' },
  { name: 'Curtains (Double Layer)', price: '₹30/sq ft' },
  { name: 'Curtains (Heavy Fabric)', price: '₹40/sq ft' },
  { name: 'Thin Carpet/ Dari', price: '₹50/sq ft' },
  { name: 'Carpet', price: '₹65/sq ft' },
  { name: 'Sofa Cleaning Onsite (1/2/3 Seater)', price: '₹500/₹950/₹1350' },
];

kidsClothes = [

  // Tops and Shirts
  { name: 'Shirt', price: '₹79/19' },
  { name: 'T-Shirt', price: '₹79/19' },
  { name: 'Banian', price: '₹79/19' },
  { name: 'Blouse/Top', price: '₹79/29' },
  { name: 'Blouse Embroidery', price: '₹99/39' },
  { name: 'Sweatshirt', price: '₹99/49' },
  { name: 'Hoodie', price: '₹99|149/49|79' },
  { name: 'Frock Top', price: '₹99|149|199/49|99' },

  // Bottom Wear
  { name: 'Pant / Pyjama', price: '₹79/₹19' },
  { name: 'Jeans Kids', price: '₹79/₹19' },
  { name: 'Shorts', price: '₹79/₹19' },
  { name: 'Skirt', price: '₹99|149|199/₹49|99' },
  { name: 'Plazo Heavy', price: '₹79/₹19' },
  { name: 'Leggings', price: '₹79/₹19' },
  { name: 'Track Pant', price: '₹79/₹19' },
  { name: 'Dungaree', price: '₹99|149/₹29|49' },

  // Dresses and Party Wear
  { name: 'Dress', price: '₹199/₹79' },
  { name: 'Dress Heavy', price: '₹299/₹149' },
  { name: 'Frock', price: '₹199/₹79' },
  { name: 'Kids Party Gown', price: '₹299/₹149' },

  // Traditional Wear
  { name: 'Kurta', price: '₹99/49' },
  { name: 'Kurti', price: '₹99/₹49' },
  { name: 'Lehenga', price: '₹299/₹149' },
  { name: 'Designer Saree', price: '' },
  { name: 'Dupatta', price: '₹79/₹39' },
  { name: 'Waistcoat', price: '₹99|149/₹49/79' },
  { name: 'Kids Blazer', price: '₹149|199/₹79|99' },

  // Winter Wear
  { name: 'Jacket', price: '₹99|149' },
  { name: 'Kids Cloths', price: '₹99/₹49' },

  // Other Items

];

footwear = [
  { name: 'Flipflops / Sandals', price: '₹199' },
  { name: 'Sports Shoes', price: '₹299,349' },
  { name: 'Sneakers/Canvas', price: '₹349,399' },
  { name: 'Leather Shoes', price: '₹499,599,699' },
  { name: 'Premium Sneakers', price: '₹399,499' },
  { name: 'Boots', price: '₹499' },
   { name: 'Kids Shoes', price: '₹199,249' }
];


priceTabs = [
  { key: 'women', label: 'Women', icon: 'bi bi-person-standing-dress' },
  { key: 'men', label: 'Men', icon: 'bi bi-person-standing' },
  { key: 'kids', label: 'Kids', icon: 'bi bi-balloon' },
  { key: 'household', label: 'Household', icon: 'bi bi-house' },
   { key: 'shoe', label: 'Footwear', icon: 'fa-shoe-prints' },
];

activeCategory = 'women';
searchTerm = '';

get activeCategoryLabel(): string {
  return this.priceTabs.find(
    tab => tab.key === this.activeCategory
  )?.label || 'Women';
}

get activeItems() {
  switch (this.activeCategory) {
    case 'men':
      return this.mensClothes;
    case 'kids':
      return this.kidsClothes;
    case 'household':
      return this.houseHold;
    case 'shoe':
      return this.footwear
    default:
      return this.womensClothes;
  }
}

get filteredItems() {
  const search = this.searchTerm.trim().toLowerCase();

  return this.activeItems.filter(item =>
    item.name.toLowerCase().includes(search)
  );
}

selectCategory(category: string) {
  this.activeCategory = category;
  this.searchTerm = '';

  const searchInput = document.querySelector(
    '.price-search input'
  ) as HTMLInputElement;

  if (searchInput) {
    searchInput.value = '';
  }
}

onSearch(event: Event) {
  this.searchTerm = (
    event.target as HTMLInputElement
  ).value;
}

}
