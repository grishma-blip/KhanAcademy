function Hero() {
  return (
    <section
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "20px 40px",
        marginTop: "10px", // so it doesn’t hide behind navbar
      }}
    >
      {/* Left Image */}
      <div style={{ flex: 1 }}>
        <img
          src="./src/assets/khanacademyimg.png"
          alt="Hero"
          style={{
            width: "80%",
            height: "auto",
            borderRadius: "25px",
            marginLeft:"75px"
          }}
        />
      </div>

      {/* Right Text Content */}
      <div style={{ flex: 1, paddingLeft: "10px" }}>
        <h1 style={{ marginTop: 0 , color:"black"}}>
          For every student,
          every classroom.
          Real Results.
        </h1>

        <p style={{ marginTop: "10px", marginBottom: "20px",color:"black" }}>
          We’re a nonprofit with the mission to provide a free, world-class education for anyone, anywhere.
        </p>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "15px" }}>
          <button style={{ padding: "10px 58px",backgroundColor:"blue",fontWeight:"bold" }}>Learners</button>
          <button style={{ padding: "10px 58px",backgroundColor:"blue",fontWeight:"bold" }}>Teachers</button>
          <button style={{ padding: "10px 58px",backgroundColor:"blue",fontWeight:"bold" }}>Parents</button>
        </div>
      </div>
    </section>
  )
}

export default Hero;
