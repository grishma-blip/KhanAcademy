export default function Footer() {
  return (
    <footer
      style={{
        background: "#06295E",
        color: "white",
        padding: "40px 30px",
        fontFamily: "sans-serif",
      }}
    >
      {/* TOP SECTION */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "40px",
          flexWrap: "wrap",
        }}
      >
        {/* LEFT Block */}
        <div style={{ maxWidth: "650px" }}>
          <h2 style={{ margin: "0", lineHeight: "1.5", opacity: 0.9 }}>
            Our mission is to provide a free, world-class education to anyone,
            anywhere. We are a nonprofit — <b>Donate</b> or <b>volunteer</b> today!
          </h2>
          <h2>
            Khan Academy is a 501 (C)(3) nonprofit <br />
            organization. Donate or Volunteer today.
          </h2>
        </div>

        {/* RIGHT Columns */}
        <div
          style={{
            display: "flex",
            gap: "100px",
            flexWrap: "wrap",
            
          }}
        >
          {/* Column 1 */}
          <div>
            <h4 style={{ marginBottom: "8px", opacity: 0.8 }}>About</h4>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>News</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Impact</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Team</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Careers</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>News</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Impact</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Team</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Careers</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>News</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Impact</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Team</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Careers</p>
          </div>

          {/* Column 2 */}
          <div>
            <h4 style={{ marginBottom: "8px", opacity: 0.8 }}>Help</h4>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Contact</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Help Center</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Support Community</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Press</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Contact</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Help Center</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Support Community</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Press</p>
          </div>

          {/* Column 3 */}
          <div>
            <h4 style={{ marginBottom: "8px", opacity: 0.8 }}>Courses</h4>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Math</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Science</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Coding</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Economics</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Math</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Science</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Coding</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Economics</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Math</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Science</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Coding</p>
            <p style={{ margin: "4px 0", opacity: 0.9 }}>Economics</p>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div
        style={{
          marginTop: "30px",
          paddingTop: "15px",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          fontSize: "14px",
          
        }}
      >
        <span>© {new Date().getFullYear()} Khan Academy</span>
        <span>Language: English</span>
      </div>
    </footer>
  );
}
