function ThreeColumnSection() {
  return (
    <section style={{ padding: "60px 50px", textAlign: "center" }}>
      
      {/* Main H1 */}
      <h1 style={{ marginBottom: "40px", color:"black" }}>
        Why Khan Academy Works
      </h1>

      {/* 3 Columns in one line */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "40px"
        }}
      >
        
        {/* Column 1 */}
        <div style={{ flex: 1 }}>
          <img
            src="./src/assets/personalized_learning_icon.png"
            alt="Feature 1"
            style={{ width: "30%", height: "auto", borderRadius: "10px" }}
          />
          <h3 style={{ marginTop: "20px",color:'black' }}>Feature One</h3>
          <p style={{color:'black'}}>
            Students practice at their own pace, first filling in gaps in their understanding and then accelerating their learning.
          </p>
        </div>

        {/* Column 2 */}
        <div style={{ flex: 1 }}>
          <img
            src="./src/assets/trusted_content_icon.png"
            alt="Feature 2"
            style={{ width: "30%", height: "auto", borderRadius: "10px" }}
          />
          <h3 style={{ marginTop: "20px",color:'black' }}>Feature Two</h3>
          <p style={{color:'black'}}>
            Created by experts, Khan Academy’s library of trusted, standards-aligned practice and lessons covers math K-12 through early college, grammar, science, history, SAT®, and more. It’s all free for learners and teachers.
          </p>
        </div>

        {/* Column 3 */}
        <div style={{ flex: 1 }}>
          <img
            src="./src/assets/empower_teachers_icon.png"
            alt="Feature 3"
            style={{ width: "30%", height: "auto", borderRadius: "10px" }}
          />
          <h3 style={{ marginTop: "20px" ,color:'black'}}>Feature Three</h3>
          <p style={{color:'black'}}>
            
With Khan Academy, teachers can identify gaps in their students’ understanding, tailor instruction, and meet the needs of every student
          </p>
        </div>

      </div>
    </section>
  );
}

export default ThreeColumnSection;
