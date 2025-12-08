function Teacher() {
  return (
    <section
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "60px 60px",
        marginTop: "10px", // so it doesn’t hide behind navbar
      }}
    >
      {/* Left Image */}
      <div style={{ flex: 1 }}>
        <img
          src="./src/assets/faces.png"
          alt="faces"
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
        <h3 style={{color:"grey"}}>Teachers</h3>
        <h1 style={{ marginTop: 0 , color:"black", fontStyle:'italic'}}>
          “I’m finally able to truly <br />differentiate my <br />classroom. 
          This has <br /> been priceless for my <br />students’ engagement.”
        </h1>

        <p style={{ marginTop: "10px", marginBottom: "20px",color:"black" }}>
          We’re a nonprofit with the mission to provide a free, world-class education for anyone, anywhere.
        </p>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "15px" }}>
          <button style={{ padding: "10px 58px",backgroundColor:"blue",fontWeight:"bold" }}>Teacher,Start Here</button>
        </div>
      </div>
    </section>
  )
}

export default Teacher;
