function NotFound() {
  return (
    <main className="max-w-5xl mx-auto min-h-[60vh] px-6 py-16 text-center">
      <h1 className="text-3xl md:text-4xl font-bold text-[#4a5d4e] mb-6">Page introuvable</h1>
      <p className="text-lg text-gray-700 leading-relaxed mb-8">
        Cette page n'existe pas ou a été déplacée.
      </p>
      <a
        href="/"
        className="inline-block bg-[#4a5d4e] text-white px-6 py-3 rounded-full hover:bg-[#38473b] transition font-semibold"
      >
        Retour à l'accueil
      </a>
    </main>
  )
}

export default NotFound
