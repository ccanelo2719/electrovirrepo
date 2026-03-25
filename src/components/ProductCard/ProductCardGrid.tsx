import ProductCard, { ProductCardProps } from "./ProductCard";

type ProductCardGridProps = {
  products: ProductCardProps[];
};

export default function ProductCardGrid({ products }: ProductCardGridProps) {
  return (
    <ul className="ml-card-grid">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard {...product} />
        </li>
      ))}
    </ul>
  );
}
