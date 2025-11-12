import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ProductCard';
import { CollectionCard } from '@/components/CollectionCard';
import { FloatingCart } from '@/components/FloatingCart';
import { EcommerceTemplate } from '@/templates/EcommerceTemplate';
import type { UseIndexLogicReturn } from '@/components/headless/HeadlessIndex';
import { Sparkles, Gift, Home, Flower2 } from 'lucide-react';

interface IndexUIProps {
  logic: UseIndexLogicReturn;
}

export const IndexUI = ({ logic }: IndexUIProps) => {
  const {
    collections,
    loading,
    loadingCollections,
    selectedCollectionId,
    filteredProducts,
    handleViewCollectionProducts,
    handleShowAllProducts,
  } = logic;

  const giftSetCollection = collections.find(c => c.handle === 'gift-sets');
  const featuredProducts = filteredProducts.filter(p => (p as any).featured);

  return (
    <EcommerceTemplate showCart={true}>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] bg-dark overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: 'url(/src/assets/hero-fragrance.jpg)',
            filter: 'brightness(0.6)'
          }}
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="text-sm font-medium text-cream">Sensorial Home Fragrance</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-cream mb-6 leading-tight">
              Transform Your Space with Scent
            </h1>
            
            <p className="text-xl text-cream/80 mb-8 leading-relaxed">
              Discover our curated collection of artisanal candles and diffusers, 
              crafted to elevate every moment at home.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-dark font-semibold px-8"
                onClick={() => {
                  document.getElementById('scent-families')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Find Your Note
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-cream text-cream hover:bg-cream/10 backdrop-blur-sm"
                onClick={() => {
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Shop Collection
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Scent Families Section */}
      <section id="scent-families" className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-dark mb-4">
              Explore by Scent Family
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Each fragrance family tells a unique story. Find the notes that resonate with you.
            </p>
          </div>
          
          {!loadingCollections && collections.length > 0 && (
            <div className="flex flex-wrap justify-center gap-3 mb-16">
              <button
                onClick={handleShowAllProducts}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  !selectedCollectionId
                    ? 'bg-primary text-dark shadow-lg scale-105'
                    : 'bg-white border-2 border-muted text-foreground hover:border-primary'
                }`}
              >
                All Scents
              </button>
              
              {collections.filter(c => c.handle !== 'gift-sets').map((collection, idx) => {
                const colors = ['bg-sage', 'bg-bronze', 'bg-primary', 'bg-plum'];
                const colorClass = selectedCollectionId === collection.id ? colors[idx % colors.length] : 'bg-white';
                
                return (
                  <button
                    key={collection.id}
                    onClick={() => handleViewCollectionProducts(collection.id)}
                    className={`px-6 py-3 rounded-full font-medium transition-all ${
                      selectedCollectionId === collection.id
                        ? `${colorClass} text-white shadow-lg scale-105`
                        : 'bg-white border-2 border-muted text-foreground hover:border-primary'
                    }`}
                  >
                    {collection.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-2">
                {selectedCollectionId 
                  ? `${collections.find(c => c.id === selectedCollectionId)?.name || 'Collection'} Fragrances` 
                  : 'Featured Collection'
                }
              </h2>
              <p className="text-muted-foreground">
                Hand-poured with natural ingredients for a clean, lasting burn
              </p>
            </div>
            
            {selectedCollectionId && (
              <Button 
                variant="outline" 
                onClick={handleShowAllProducts}
                className="hidden md:flex"
              >
                View All
              </Button>
            )}
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-card rounded-lg h-96 animate-pulse"></div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-card rounded-lg">
              <Flower2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                No fragrances available in this family yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Gift Sets Section */}
      {giftSetCollection && (
        <section className="py-20 bg-dark-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/20 px-4 py-2 rounded-full mb-4">
                <Gift className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-cream">Perfect for Gifting</span>
              </div>
              <h2 className="text-4xl font-serif font-bold text-cream mb-4">
                Curated Gift Sets
              </h2>
              <p className="text-lg text-cream/70 max-w-2xl mx-auto">
                Beautifully packaged fragrance collections for every occasion
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.filter(p => (p as any).tags?.includes('gift-set')).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            <div className="text-center mt-8">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-dark"
                onClick={() => handleViewCollectionProducts(giftSetCollection.id)}
              >
                View All Gift Sets
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Guide Section - Scent Your Spaces */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-dark mb-4">
              Scent Your Spaces
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the art of layering fragrances for every room in your home
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-sage/10 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <Home className="h-7 w-7 text-sage" />
              </div>
              <h3 className="text-xl font-serif font-bold text-dark mb-3">
                Living Spaces
              </h3>
              <p className="text-muted-foreground mb-4">
                Welcome guests with warm, inviting scents. Try woody or oriental notes 
                for a cozy atmosphere that encourages conversation.
              </p>
              <Button 
                variant="link" 
                className="text-primary p-0"
                onClick={() => {
                  const woody = collections.find(c => c.handle === 'woody');
                  if (woody) handleViewCollectionProducts(woody.id);
                }}
              >
                Explore Woody Scents →
              </Button>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <Flower2 className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-bold text-dark mb-3">
                Bedrooms
              </h3>
              <p className="text-muted-foreground mb-4">
                Create a calming sanctuary with soft floral or herbal notes. 
                Perfect for unwinding and promoting restful sleep.
              </p>
              <Button 
                variant="link" 
                className="text-primary p-0"
                onClick={() => {
                  const floral = collections.find(c => c.handle === 'floral');
                  if (floral) handleViewCollectionProducts(floral.id);
                }}
              >
                Explore Floral Scents →
              </Button>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-secondary/10 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="text-xl font-serif font-bold text-dark mb-3">
                Work Areas
              </h3>
              <p className="text-muted-foreground mb-4">
                Energize your space with fresh citrus or green notes. 
                Boost focus and creativity with invigorating fragrances.
              </p>
              <Button 
                variant="link" 
                className="text-primary p-0"
                onClick={() => {
                  const citrus = collections.find(c => c.handle === 'citrus');
                  if (citrus) handleViewCollectionProducts(citrus.id);
                }}
              >
                Explore Citrus Scents →
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-6">
            Ready to Find Your Signature Scent?
          </h2>
          <p className="text-xl text-cream/80 mb-8">
            Let your nose be your guide. Explore our complete collection of artisanal fragrances.
          </p>
          
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-dark font-semibold px-10"
            onClick={() => {
              handleShowAllProducts();
              document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Shop All Fragrances
          </Button>
        </div>
      </section>

      <FloatingCart />
    </EcommerceTemplate>
  );
};
