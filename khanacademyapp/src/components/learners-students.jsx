function Learners() {
  return (
    <section
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "90px 60px",
        marginTop: "10px",
      }}
    >
      {/* Right Text Content (now first in code, appears left) */}
      <div style={{ flex: 1, paddingLeft: "10px" }}>
        <h3 style={{ color: "grey" }}>Learners & Students</h3>
        <h1 style={{ marginTop: 0, color: "black", fontStyle: "italic" }}>
          You can learn <br /> anything.
        </h1>

        <p style={{ marginTop: "10px", marginBottom: "20px", color: "black" }}>
          Build a deep, solid understanding in math, science, grammar, history, SAT®, and more.
        </p>

        <div style={{ display: "flex", gap: "15px" }}>
          <button style={{ padding: "10px 58px", backgroundColor: "blue", fontWeight: "bold" }}>
            Teacher, Start Here
          </button>
        </div>
      </div>

      {/* Image on the Right */}
      <div style={{ flex: 1 }}>
        <img
          src="./src/assets/laptop_collage.png"
          alt="faces"
          style={{
            width: "80%",
            height: "auto",
            borderRadius: "25px",
            marginLeft: "75px",
          }}
        />
      </div>
    </section>
  );
}

export default Learners;
