import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/hanken-grotesk";
/* The original hero from `main`, ported from Tailwind to the redesign's plain CSS:
   copy and the "Start Your Journey" sign-in on the left (1/3), a tilted bento of photo
   cards with coloured borders on the right (2/3), all on the purple → pink → yellow blur.
   Each card keeps its own rotation, scale and hover from the original. */
const cards = [
  { src: "media/clear-skin.webp", alt: "Woman touching her clear cheek", border: "#fde047", rot: 2, hrot: 6, s: 1.1, hs: 1.15, top: true },
  { src: "media/product-hands-4.webp", alt: "Hands holding Future Proof", border: "#6ee7b7", rot: -6, hrot: 3, s: 1.05, hs: 1.25 },
  { src: "media/person-hero.webp", alt: "Woman applying cream", border: "#fca5a5", rot: 2, hrot: 6, s: 1.1, hs: 1.05 },
  { src: "media/woman-smile-2.webp", alt: "Woman smiling after her routine", border: "#c084fc", rot: -3, hrot: 6, s: 1.05, hs: 1.1 },
  { src: "media/hydrate-skin.webp", alt: "Woman with hydrated skin", border: "#be185d", rot: -6, hrot: 6, s: 1.1, hs: 1.1, cls: "tall" },
  { src: "media/men-happy.webp", alt: "Two friends wearing face masks", border: "#06b6d4", rot: 3, hrot: -6, s: 1.1, hs: 1, cls: "wide sat" },
  { src: "media/regrow-hair.webp", alt: "Man running a hand through his hair", border: "#ca8a04", rot: 6, hrot: 3, s: 1, hs: 1.05, cls: "tall" },
  { src: "media/product-hands.webp", alt: "Curology products by a bathroom sink", border: "#9333ea", rot: -3, hrot: 3, s: 1.1, hs: 1.05, cls: "wide" }
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="blob" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span className="pulse" aria-hidden="true" />Dermatology-backed skin &amp; hair care</p>
          <h1>Timeless skin<span className="dot-r">.</span><br />Lush hair<span className="dot-y">.</span><br /><em>Beautifully you</em><span className="dot-p">.</span></h1>
          <p className="lede">Custom formulas for acne, dark spots, fine lines and hair growth, made for you by a dermatology provider and delivered to your door.</p>
          <form className="journey" onSubmit={(e) => e.preventDefault()}>
            <h3>Start your journey</h3>
            <label className="sr-only" htmlFor="heroUser">Username</label>
            <input id="heroUser" type="text" autoComplete="username" placeholder="Username" />
            <label className="sr-only" htmlFor="heroPass">Password</label>
            <input id="heroPass" type="password" autoComplete="current-password" placeholder="Password" />
            <button className="signin" type="submit">Sign in</button>
            <p className="fine">New here? <a href="#routine">Take the 2-minute skin quiz</a></p>
          </form>
        </div>
        <div className="bento" aria-label="Curology members and products">
          {cards.map((c, i) => (
            <figure key={i} className={`tile ${c.cls || ""} ${c.top ? "top" : ""}`}
              style={{ "--r": `${c.rot}deg`, "--hr": `${c.hrot}deg`, "--s": c.s, "--hs": c.hs, "--b": c.border }}>
              <img src={c.src} alt={c.alt} width="550" height="550" loading={i < 4 ? "eager" : "lazy"} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
