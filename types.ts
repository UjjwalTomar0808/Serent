export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category?: string;
}

export interface CategoryCardProps {
  index: string;
  title: string;
  description: string;
  variant: 'beige' | 'white' | 'black';
  link?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  image: string;
}
