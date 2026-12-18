const IMAGES = [
  {
    name: 'terrasse-facade-jour',
    height: 988,
    alt: "Terrasse du gîte au pied de la façade troglodyte, avec une table en bois et un escalier métallique",
  },
  { name: 'terrasse-facade-nuit', height: 988, alt: '' },
  { name: 'vue-loire-lilas', height: 1440, alt: '' },
]

const imageUrl = (name, width) => `${import.meta.env.BASE_URL}images/hero/${name}-${width}.webp`

function HeroBackground() {
  return (
    <div className="hero-crossfade absolute inset-0">
      {IMAGES.map(({ name, height, alt }, index) => (
        <img
          key={name}
          className={`bg-image img-${index + 1} object-cover`}
          src={imageUrl(name, 1920)}
          srcSet={`${imageUrl(name, 960)} 960w, ${imageUrl(name, 1920)} 1920w`}
          sizes="100vw"
          width={1920}
          height={height}
          alt={alt}
          fetchPriority={index === 0 ? 'high' : undefined}
          // Lazy images are not preloaded, so they do not compete with the first one.
          loading={index === 0 ? undefined : 'lazy'}
        />
      ))}
    </div>
  )
}

export default HeroBackground
