import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ProductCard from '@/components/ProductCard'
import ProductGallery from '@/components/ProductGallery'
import ProductInfo from '@/components/ProductInfo'
import JsonLd from '@/components/JsonLd'
import SectionTitle from '@/components/SectionTitle'
import { getCategories, getProductBySlug, getProducts, getRelatedProducts } from '@/lib/catalog'
import { breadcrumbJsonLd, pageMetadata, productJsonLd } from '@/lib/seo'

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  return product ? pageMetadata({
        title: product.name,
        description: product.description,
        path: `/producto/${product.slug}`,
        image: product.images[0] ? { url: product.images[0].url, alt: product.images[0].alt } : undefined,
      }) : {}
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  const [categories, related] = await Promise.all([getCategories(), getRelatedProducts(product.id)])
  const category = categories.find((c) => c.id === product.category_id)

  return (
    // El espacio para la barra fija inferior de móvil lo reserva ProductInfo en <body>.
    <div>
      <JsonLd
        data={[
          productJsonLd(product, category),
          breadcrumbJsonLd([
            { name: 'Inicio', path: '/' },
            ...(category ? [{ name: category.name, path: `/categoria/${category.slug}` }] : []),
            { name: product.name, path: `/producto/${product.slug}` },
          ]),
        ]}
      />
      <section className="mx-auto max-w-[1320px] px-4 pb-16 pt-8 sm:px-6 lg:pb-24 lg:pt-10">
        <nav aria-label="Ruta de navegación" className="mb-6 truncate text-sm text-smoke">
          <Link href="/" className="transition hover:text-blood">Inicio</Link>
          {category && (
            <>
              <span className="mx-2">/</span>
              <Link href={`/categoria/${category.slug}`} className="transition hover:text-blood">{category.name}</Link>
            </>
          )}
          <span className="mx-2">/</span>
          <span className="font-semibold text-ink">{product.name}</span>
        </nav>

        {/* key: al pasar de un producto a otro se reinician talla, foto activa y favoritos */}
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <ProductGallery key={`galeria-${product.id}`} name={product.name} images={product.images} art={product.art} />
          <ProductInfo key={product.id} product={product} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-sand/60">
          <div className="mx-auto max-w-[1320px] px-4 py-20 sm:px-6 lg:py-24">
            <SectionTitle kicker="Completa tu outfit" title={<>TAMBIÉN TE<br />PUEDE GUSTAR</>} />
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
