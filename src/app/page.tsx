import Image from "next/image";

const sofas = [
  { src: "/images/sofa-blue.jpg", alt: "Blue Sofa" },
  { src: "/images/sofa-green.jpg", alt: "Green Sofa" },
  { src: "/images/sofa-pink.jpg", alt: "Pink Sofa" },
  { src: "/images/sofa-yellow.jpg", alt: "Yellow Sofa" },
];

export default function Home() {
  return (
    <div style={{ fontFamily: "sans-serif", background: "#fff" }}>
      {/* Header */}
      <header style={{ display: "flex", alignItems: "center", padding: "1rem 2rem", borderBottom: "1px solid #eee" }}>
        <div style={{ display: "flex", alignItems: "center", flex: 1 }}>
          <Image src="/images/logo.png" alt="Sofaholic Logo" width={40} height={40} />
          <span style={{ fontWeight: "bold", fontSize: "1.2rem", marginLeft: 8 }}>Sofaholic</span>
        </div>
        <div style={{ flex: 2, display: "flex", justifyContent: "center" }}>
          <input
            type="text"
            placeholder="Search"
            style={{
              width: "60%",
              padding: "0.5rem 2.5rem 0.5rem 1rem",
              borderRadius: 20,
              border: "1px solid #ccc",
              background: "#f5f5f5",
              fontSize: "1rem",
            }}
          />
        </div>
        <nav style={{ flex: 1, display: "flex", justifyContent: "flex-end", gap: "2rem", fontWeight: 600 }}>
          <a href="#" style={{ textDecoration: "none", color: "#000" }}>Home</a>
          <a href="#" style={{ textDecoration: "none", color: "#000" }}>Contact</a>
          <a href="#" style={{ textDecoration: "none", color: "#000" }}>Sign Up</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={{ position: "relative", width: "100%", height: 350, marginBottom: 40 }}>
        <Image
          src="/images/hero.jpg"
          alt="Modern Furniture"
          layout="fill"
          objectFit="cover"
          style={{ borderRadius: 0 }}
          priority
        />
        <div style={{
          position: "absolute", left: 40, top: 120, background: "#4B3F2A", color: "#fff",
          padding: "1.2rem 1.5rem", borderRadius: 4, fontWeight: 700, fontSize: 22,
        }}>
          SHOP<br />NOW
        </div>
        <div style={{
          position: "absolute", right: 40, top: 40, background: "#fff", color: "#4B3F2A",
          padding: "1.2rem 2rem", borderRadius: 4, fontWeight: 700, fontSize: 28, textAlign: "right",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
        }}>
          MODERN<br />FURNITURE
        </div>
      </section>

      {/* Sofa Gallery */}
      <section style={{ display: "flex", justifyContent: "center", gap: 32, marginBottom: 60 }}>
        {sofas.map((sofa, idx) => (
          <div key={idx} style={{
            background: "#fafafa", borderRadius: 24, padding: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            width: 260, height: 220, display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Image
              src={sofa.src}
              alt={sofa.alt}
              width={220}
              height={160}
              style={{ borderRadius: 16, objectFit: "cover" }}
            />
          </div>
        ))}
      </section>
    </div>
  );
}