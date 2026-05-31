function Referencias() {
  return (
    <div className="container mt-4 pagina-cuaderno">
      <div className="anillos">
        <div className="anillo"></div>
        <div className="anillo"></div>
        <div className="anillo"></div>
        <div className="anillo"></div>
        <div className="anillo"></div>
        <div className="anillo"></div>
      </div>

      <h1 className="mb-2">Error 404: No entiendo.</h1>
      <p style={{ color: "#555", marginBottom: "30px" }}>
        Tal vez deberia haberme quedado a la clase de repaso pero dejo videos
        ideales para no perder motivacion y entender.
      </p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        <img
          src="https://media1.tenor.com/m/0i0ZxbRgVyAAAAAd/meonly.gif"
          alt="gif 1"
          style={{ width: "280px", borderRadius: "12px" }}
        />
        <img
          src="https://media1.tenor.com/m/pHUUu29gQOQAAAAd/ibai-yo-explicando.gif"
          alt="gif 2"
          style={{ width: "280px", borderRadius: "12px" }}
        />
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Video 1</h5>
          <div
            style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}
          >
            <iframe
              src="https://www.youtube.com/embed/-rmGfk92-yI"
              title="Video 1"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          </div>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Video 2</h5>
          <div
            style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}
          >
            <iframe
              src="https://www.youtube.com/embed/r_EMdz5cNnQ"
              title="Video 2"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Referencias;
