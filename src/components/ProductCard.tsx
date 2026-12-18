import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { formatPrice, WatchProduct } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: WatchProduct;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isWishlisted, toggleWishlist, addToBag } = useStore();
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="group bg-[#141518] border border-[#22242A] hover:border-[#80694A] transition-all duration-300 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#08090B]">
        <Link to={`/watches/${product.slug}`} className="block w-full h-full">
          <ResilientImage
            src={product.image}
            alt={`${product.name} luxury mechanical wristwatch`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-10 h-10 bg-[#08090B]/85 border border-[#2A2C32] flex items-center justify-center text-[#F0EBDD] hover:border-[#C6A66B] transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${wishlisted ? 'fill-[#C6A66B] text-[#C6A66B]' : 'text-[#BFC1C3]'}`}
            strokeWidth={1.5}
          />
        </button>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B] mb-2">
            {product.collectionLabel} <span aria-hidden="true">·</span> {product.movementType}
          </p>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-editorial text-2xl text-[#F0EBDD] group-hover:text-[#C6A66B] transition-colors">
              <Link to={`/watches/${product.slug}`}>{product.name}</Link>
            </h3>
            <span className="font-mono text-sm tabular-nums text-[#F0EBDD] shrink-0">
              {formatPrice(product.price)}
            </span>
          </div>
          <p className="mt-2.5 text-sm text-[#BFC1C3] leading-relaxed line-clamp-2">
            {product.description}
          </p>
          <p className="mt-3 text-xs text-[#80694A]">
            {product.caseMaterialLabel} · {product.dialColourLabel} · {product.strapMaterialLabel}
          </p>
        </div>

        <div className="pt-4 border-t border-[#22242A] flex items-center justify-between gap-3">
          <Link
            to={`/watches/${product.slug}`}
            className="text-xs uppercase tracking-[0.16em] text-[#F0EBDD] hover:text-[#C6A66B] transition-colors"
          >
            Inspect Timepiece →
          </Link>
          <button
            type="button"
            onClick={() =>
              addToBag({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                collectionLabel: product.collectionLabel,
                price: product.price,
                quantity: 1,
                image: product.image,
                configuration: product.configuration,
              })
            }
            className="px-4 py-2 border border-[#32353D] text-[11px] uppercase tracking-[0.15em] text-[#F0EBDD] hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
};
