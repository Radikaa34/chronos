import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { WATCH_PRODUCTS, formatPrice } from '../data/products';
import { ResilientImage } from '../components/ResilientImage';
import { Footer } from '../components/Footer';

export const WishlistPage: React.FC = () => {
  const { wishlist, toggleWishlist, addToBag } = useStore();
  const savedProducts = WATCH_PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-14 space-y-10">
        <div className="border-b border-[#1D1F24] pb-6">
          <p className="text-xs uppercase tracking-[0.24em] text-[#C6A66B]">Curated Selection</p>
          <h1 className="font-editorial text-4xl sm:text-6xl text-[#F0EBDD] mt-1">
            Saved Wishlist
          </h1>
          <p className="text-xs text-[#80694A] mt-2">
            Saved locally in your browser so your favoured timepieces remain ready when you return.
          </p>
        </div>

        {savedProducts.length === 0 ? (
          <div className="py-24 text-center bg-[#141518] border border-[#23252A] space-y-5 px-6">
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#F0EBDD]">
              SOME THINGS ARE WORTH WAITING FOR.
            </h2>
            <p className="text-sm text-[#BFC1C3] max-w-md mx-auto">
              Bookmark timepieces across NOIR, AUREUS, MERIDIAN, and ATELIER to compare them side by side.
            </p>
            <Link
              to="/collections"
              className="inline-block px-8 py-4 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors"
            >
              Discover the Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {savedProducts.map((product) => (
              <article
                key={product.id}
                className="bg-[#141518] border border-[#23252A] flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#08090B]">
                  <Link to={`/watches/${product.slug}`}>
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B]">
                      {product.collectionLabel} · {product.movementType}
                    </p>
                    <div className="flex items-baseline justify-between gap-4 mt-1">
                      <h2 className="font-editorial text-2xl text-[#F0EBDD]">
                        <Link to={`/watches/${product.slug}`}>{product.name}</Link>
                      </h2>
                      <span className="font-mono text-sm tabular-nums text-[#F0EBDD]">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#23252A] flex items-center gap-3">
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
                      className="flex-1 py-2.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[#D5B87E] transition-colors cursor-pointer"
                    >
                      Add to Bag
                    </button>
                    <Link
                      to={`/watches/${product.slug}`}
                      className="px-4 py-2.5 border border-[#32353D] text-xs uppercase tracking-[0.14em] text-[#F0EBDD] hover:border-[#C6A66B]"
                    >
                      Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="p-2.5 border border-[#2A2C32] text-[#80694A] hover:text-[#F0EBDD] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};
