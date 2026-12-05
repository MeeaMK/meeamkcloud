function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <p className="eyebrow">WELCOME TO DOGFINDER</p>

        <h1>Find your perfect dog breed.</h1>

        <p>
          Discover different dog breeds, explore their
          characteristics and find the perfect companion
          for your lifestyle.
        </p>

        <p>
          Browse hundreds of dog breeds and save your
          favourite ones to your personal collection.
        </p>
      </section>

      <section className="home-info">
        <h2>What can you do here?</h2>

        <div className="info-grid">
          <div>
            <h3>Explore breeds</h3>
            <p>Search and discover different dog breeds.</p>
          </div>

          <div>
            <h3>Learn more</h3>
            <p>Read about characteristics and lifespan.</p>
          </div>

          <div>
            <h3>Save favourites</h3>
            <p>Keep your favourite breeds in one place.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;