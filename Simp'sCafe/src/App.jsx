import React, { useEffect } from 'react';

function App() {
  useEffect(() => {
    const handleSmoothScroll = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (target) {
        e.preventDefault();
        const element = document.querySelector(target.getAttribute('href'));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleSmoothScroll);
    return () => document.removeEventListener('click', handleSmoothScroll);
  }, []);

  return (
    <div className="bg-cream-bg text-on-background font-body-md overflow-x-hidden">

      {/*  */}
      <header className="w-full top-0 sticky z-50 bg-surface border-b border-on-surface">
        <nav className="max-w-container-max mx-auto px-margin-desktop flex justify-between items-center h-[80px]">
          <div className="flex items-center gap-8">
            <img alt="Simp's Cafe Logo" className="h-[72px] w-auto mix-blend-multiply" loading="lazy" src="/logo.png" />
          </div>
          <div className="hidden md:flex gap-12 items-center">
            <a className="font-button-text text-button-text uppercase tracking-widest text-on-surface hover:text-primary transition-colors duration-200" href="#menu">Menu</a>
            <a className="font-button-text text-button-text uppercase tracking-widest text-on-surface hover:text-primary transition-colors duration-200" href="#about">About Us</a>
            <a className="font-button-text text-button-text uppercase tracking-widest text-on-surface hover:text-primary transition-colors duration-200" href="#contact">Contacts</a>
          </div>
          <button className="bg-on-background text-paper-white px-8 py-3 font-button-text text-button-text uppercase tracking-widest hover:bg-primary-container active:scale-95 transition-all">
            Order Now
          </button>
        </nav>
      </header>
      {/*  */}
      <section className="snap-start relative min-h-[90vh] flex flex-col justify-center border-b border-on-background overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/3 border-l border-on-background bg-primary-container hidden lg:block">
          <div className="flex h-full items-center justify-center p-8">
            <p className="vertical-text font-label-caps text-paper-white text-[24px] uppercase tracking-[0.5em] opacity-30">ESTABLISHED 2024</p>
          </div>
        </div>
        <div className="max-w-container-max mx-auto px-margin-desktop relative z-10 w-full py-20">
          <div className="max-w-4xl">
            <span className="inline-block bg-soft-pink text-on-background px-4 py-1 font-label-caps mb-8 border border-on-background">CRAFTED WITH MODERN HERITAGE</span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-background uppercase leading-tight mb-8">
              EXPERIENCE THE<br />
              <span className="text-primary-container">LANGUAGE</span> OF TASTE
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-12 border-l-4 border-primary-container pl-6">
              Where culinary innovation meets traditional warmth. At Simp's Cafe, every bite tells a story of craftsmanship and high-end street food culture.
            </p>
            <div className="flex flex-wrap gap-6">
              <a className="bg-on-background text-paper-white px-10 py-5 font-button-text text-button-text uppercase tracking-widest hard-shadow transition-all hover:bg-primary-container hover:text-white" href="#menu">
                Explore Menu
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-margin-desktop hidden md:block w-full overflow-hidden">
          <div className="flex w-max animate-marquee">
            {[1, 2].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-12 whitespace-nowrap shrink-0"
              >
                <span className="font-display-lg text-[40px] opacity-10">BUBBLE WAFFLES</span>
                <span className="font-display-lg text-[40px] opacity-10">•</span>

                <span className="font-display-lg text-[40px] opacity-10">BISCOFF CLOUD</span>
                <span className="font-display-lg text-[40px] opacity-10">•</span>

                <span className="font-display-lg text-[40px] opacity-10">SMASH BURGERS</span>
                <span className="font-display-lg text-[40px] opacity-10">•</span>

                <span className="font-display-lg text-[40px] opacity-10">MATCHA CRUSH</span>
                <span className="font-display-lg text-[40px] opacity-10">•</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/*  */}
      <section className="snap-start py-section-gap max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-gutter" id="about">
        <div className="md:col-span-5 relative">
          <div className="aspect-[4/5] bg-paper-white border border-on-background p-4 relative">
            <div className="w-full h-full relative overflow-hidden">
              <img className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" loading="lazy" data-alt="A sophisticated editorial-style food photograph featuring a gourmet bubble waffle being drizzled with chocolate sauce. The background is a minimalist cafe with warm wooden textures and high-contrast lighting. The aesthetic is clean, modern, and premium, reflecting a heritage-meets-contemporary vibe." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcLWTT61NgWGFwSnbvfO97EAAhjd5J0rOjI2yDMXKSI05jhmBh9_sgbc4dgnMYe1OYih19iR8J8pq8TzrBPW4jCSpOmUY3SUfg7Grx1zOSZ9f0C4sc291Ojt7jZacHc1H7QGCWxeKfYextXPGXnz-xaCkEuzT0CJxOPRUW6rI8TAKbQoQYmutS5XUksnGWlAP-kXdtUEENvDroMuuhps8d3XbhTIDAVa7qoxLPr4yr7RBenoaqC-q5NKVEbmYttSnEdMCoRRAmMLc" />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-primary-container text-white p-8 border border-on-background hard-shadow hidden sm:block">
              <span className="font-display-lg text-4xl">100%</span>
              <p className="font-label-caps text-xs">AUTHENTIC RECIPES</p>
            </div>
          </div>
        </div>
        <div className="md:col-span-7 flex flex-col justify-center">
          <span className="font-label-caps text-primary-container mb-4 block">OUR STORY</span>
          <h2 className="font-headline-lg text-headline-lg mb-8 uppercase">BLENDING TRADITION &amp; INNOVATION</h2>
          <div className="space-y-6">
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Simp's Cafe was born from a simple obsession: perfecting the intersection of comfort food and gourmet precision. We don't just serve desserts and snacks; we curate sensory experiences.
            </p>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              From our signature bubble waffles to our artisanal matcha blends, every ingredient is selected with a "Modern Heritage" philosophy—honoring the roots while aggressively pushing the boundaries of what cafe food can be.
            </p>
            <div className="pt-8 grid grid-cols-2 gap-8 border-t border-on-surface/20">
              <div>
                <h4 className="font-headline-md text-headline-md text-on-background">01</h4>
                <p className="font-label-caps text-primary-container">PREMIUM SOURCE</p>
              </div>
              <div>
                <h4 className="font-headline-md text-headline-md text-on-background">02</h4>
                <p className="font-label-caps text-primary-container">CHEF DRIVEN</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*  */}
      <section className="snap-start bg-on-background text-paper-white py-section-gap" id="menu">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          <div className="flex justify-between items-end mb-20 border-b border-paper-white/20 pb-10">
            <div>
              <span className="font-label-caps text-tertiary-fixed mb-4 block uppercase tracking-widest">Seasonal selection</span>
              <h2 className="font-display-lg text-5xl md:text-7xl uppercase">POPUP MENU</h2>
            </div>
            <p className="font-body-md max-w-xs text-right opacity-60 hidden md:block">
              Explore our curated collection of contemporary street food classics, reimagined for the modern palate.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-gutter gap-y-20">
            {/*  */}
            <div className="space-y-8">
              <h3 className="font-label-caps text-primary-fixed border-b border-paper-white/10 pb-2">BUBBLE WAFFLES</h3>
              <div className="group cursor-pointer">
                <div className="aspect-square overflow-hidden mb-6 border border-paper-white/10 relative">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" data-alt="Close-up shot of a Choco Overload Bubble Waffle, overflowing with rich chocolate syrup, dark chocolate flakes, and creamy swirls. Set against a dark, moody background with dramatic spotlighting to emphasize textures. High-end food photography style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9zRVmcifIJzCDI6GGlIBIfuI1Q2L8eKMamt2JsPjhNZefw4Nx14N2wlXXA_EboZA8PDsT-InirMspt9T7_ykhKZ7yuFB12TLsQBjUD0ilIRy5-qSTu5hfCqZHRJmKspSp4x1bbuMEhm4hVIt5SJUGfoOx0ANl-3MeM4JrNiZJPd0JPVjjvlgtMml6pdRcLk1P-b2fPYPxOc53sQpqLEQATIcrjN1gcIP-dDp_UVfPs5wFX3LiKikjIxrTjcmIlxo1d3qRoEzI63Y" />
                  <span className="absolute top-4 right-4 bg-tertiary-fixed text-on-background font-label-caps px-2 py-1">BESTSELLER</span>
                </div>
                <div className="flex justify-between items-center">
                  <h4 className="font-headline-md text-xl uppercase">Choco Overload</h4>
                  <span className="font-label-caps">₹299</span>
                </div>
              </div>
              <div className="group cursor-pointer flex justify-between items-center border-t border-paper-white/10 pt-4">
                <h4 className="font-headline-md text-xl uppercase">Biscoff Cloud</h4>
                <span className="font-label-caps">₹299</span>
              </div>
            </div>
            {/*  */}
            <div className="space-y-8">
              <h3 className="font-label-caps text-primary-fixed border-b border-paper-white/10 pb-2">SIGNATURE DRINKS</h3>
              <div className="group cursor-pointer">
                <div className="aspect-square overflow-hidden mb-6 border border-paper-white/10">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" data-alt="An aesthetic green matcha drink with vibrant pink strawberry layers, served in a minimalist tall glass with clear ice cubes. Soft natural light, high-contrast shadows. The colors are punchy and modern, matching the brand's energetic food vibe." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoXnGNlFzpQW7UhkvWCM2mbYOsSAHMAt2D6_t3c9iERk4e5sFnPe4GH7gMO8kZ4K7Dy7zHB97vY3I2D9WmpC7uZRpm_ZEgbd0cHTnMhvtFIvvQdtjFm3tTK7OZgKIFSlGP0Dhd9vZNlOKEKIfMeNxnnEbAZY5PUqmSopssnEEKv82KRHWlK1phFyu0YHO_G_Sf9NTEa-1buhOeVe77_44WCvlDcgWLtMjfSIdShkyETi8yzFFBSf3k_h2bB-202N4-wVE_6nRIJQQ" />
                </div>
                <div className="flex justify-between items-center">
                  <h4 className="font-headline-md text-xl uppercase">Strawberry Matcha</h4>
                  <span className="font-label-caps">₹179</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between border-t border-paper-white/10 pt-4"><span className="font-headline-md text-lg uppercase">Biscoff Crush</span><span className="font-label-caps">₹169</span></div>
                <div className="flex justify-between border-t border-paper-white/10 pt-4"><span className="font-headline-md text-lg uppercase">Mango Slush</span><span className="font-label-caps">₹129</span></div>
                <div className="flex justify-between border-t border-paper-white/10 pt-4"><span className="font-headline-md text-lg uppercase">The Bad Idea</span><span className="font-label-caps">₹109</span></div>
              </div>
            </div>
            {/*  */}
            <div className="space-y-8">
              <h3 className="font-label-caps text-primary-fixed border-b border-paper-white/10 pb-2">BROWNIE BLOCS</h3>
              <div className="group cursor-pointer">
                <div className="aspect-square overflow-hidden mb-6 border border-paper-white/10">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" data-alt="A thick, gooey chocolate brownie slice placed on a minimalist ceramic plate. The texture is dense and fudgy with a slight crackle on top. Harsh, editorial lighting creating deep blacks and crisp whites in the environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB05P6zA_XErYavsmWE0iOj5lgC65qJRzUWKVulZFTu6QMKXRSnWfln5UizAa3uYjK2ATyPC5o4neXI5ovCAK3OIX46nDnd_awyhzAjTFbTinzcSJzZ89yAFNVvANBGJMN_xTkOlYX_3PsdsAvNgIa9ed3rIzqyqV-6kVY_ITyY9jEMduJ1zAnf4xTeUOQK8RvZGzIZmcDXnvwNTvfiz-DgPZJYY16xIA2BPTwOZa0qQyNpF5wRotnUfSVUvO0xuZirFXt9P9dcoSs" />
                </div>
                <div className="flex justify-between items-center">
                  <h4 className="font-headline-md text-xl uppercase">Brownie Bloc</h4>
                  <span className="font-label-caps">₹109</span>
                </div>
              </div>
              <div className="flex justify-between border-t border-paper-white/10 pt-4"><span className="font-headline-md text-xl uppercase">Heartbreaker</span><span className="font-label-caps">₹169</span></div>
            </div>
            {/*  */}
            <div className="space-y-8">
              <h3 className="font-label-caps text-primary-fixed border-b border-paper-white/10 pb-2">CRISP SAVORIES</h3>
              <div className="group cursor-pointer">
                <div className="aspect-square overflow-hidden mb-6 border border-paper-white/10">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading='lazy' data-alt="A high-angle shot of golden, crispy fries dusted with fiery red peri-peri spice. Served in a minimalist tray on a cream-colored surface. The lighting is bright and clean, emphasizing the crunch and the vibrant red spice." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCwQ4Pu1QzL8a3VNPxPRynJBBph9NqlEQ8PJMCh621acPSEsa8cqaC8Sw5XjapfA6-qApoRa7Po7mjJ10Jes3vOq5eKesn69ooHBHIJKEEndMzddPgBBFvtd_-7x6sBItxLKqs568esnw-yBOsDZGXjVsp5sgYm9iP5iIAgBzbDrXCvNgqTPQA-fZLXHaYTGTKc_EJ9HQ2USxYtWEvUNgYlHbOmg1hXuSVBFDnaiAU_XgJTx6faSpTUl4PZhBZXSBwqs4tf9vkrac" />
                </div>
                <div className="flex justify-between items-center">
                  <h4 className="font-headline-md text-xl uppercase">Peri Peri Fries</h4>
                  <span className="font-label-caps">₹139</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between border-t border-paper-white/10 pt-4"><span className="font-headline-md text-lg uppercase">Naxcho Fix</span><span className="font-label-caps">₹139</span></div>
                <div className="flex justify-between border-t border-paper-white/10 pt-4"><span className="font-headline-md text-lg uppercase">Xtra Cheesy</span><span className="font-label-caps">₹179</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*  */}
      <section className="snap-start py-section-gap relative bg-cream-bg">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          <div className="bg-primary-container text-white p-12 md:p-20 relative overflow-hidden border border-on-background hard-shadow flex flex-col md:flex-row items-center gap-12">
            <div className="absolute -top-20 -left-20 w-64 h-64 border-[40px] border-paper-white/10 rounded-full"></div>
            <div className="relative z-10 flex-1 text-center md:text-left">
              <span className="bg-tertiary-fixed text-on-background px-4 py-1 font-label-caps mb-6 inline-block">LIMITED TIME COMBO</span>
              <h2 className="font-display-lg text-6xl md:text-8xl uppercase mb-6 leading-none">ZESTY<br />COMBO</h2>
              <p className="font-body-lg text-2xl max-w-md opacity-90 font-medium">Fries + Any Drink of your choice</p>
            </div>
            <div className="relative z-10 text-center md:text-right">
              <div className="font-display-lg text-[100px] md:text-[160px] leading-none mb-4">₹250</div>
              <button className="bg-on-background text-paper-white px-12 py-5 font-button-text text-button-text uppercase tracking-widest hover:bg-paper-white hover:text-on-background transition-all">
                CLAIM OFFER
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 opacity-20 rotate-12">
              <span className="material-symbols-outlined text-[200px]" style={{ fontVariationSettings: "'FILL' 1" }}>fastfood</span>
            </div>
          </div>
        </div>
      </section>
      {/*  */}
      <section className="snap-start py-section-gap border-t border-on-background" id="contact">
        <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="flex flex-col">
            <h2 className="font-display-lg text-5xl uppercase mb-8">SAY HELLO</h2>
            <p className="font-body-lg text-on-surface-variant mb-12 max-w-md">
              Looking for a private event catering or just want to tell us how much you loved that Biscoff Cloud? Drop us a line.
            </p>
            <div className="space-y-4 mb-16">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-primary-container">location_on</span>
                <span className="font-body-md font-semibold">123 Culinary Row, Food District, MH</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-primary-container">mail</span>
                <span className="font-body-md font-semibold">hello@simpscafe.com</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-primary-container">phone</span>
                <span className="font-body-md font-semibold">+91 98765 43210</span>
              </div>
            </div>

            {/* Empty space below details */}
            <div className="mt-auto pt-8 border-t border-on-surface/20">
              <img alt="Simp's Cafe Logo" className="w-96 max-w-full opacity-90 mix-blend-multiply" loading="lazy" src="/logo.png" />
            </div>
          </div>
          <div className="bg-paper-white p-12 border border-on-background hard-shadow">
            <form className="space-y-8">
              <div className="relative">
                <label className="font-label-caps text-[10px] text-on-surface-variant uppercase">Your Name</label>
                <input className="w-full bg-transparent border-b-2 border-on-background py-3 focus:outline-none focus:border-primary-container transition-colors font-headline-md text-lg rounded-none" placeholder="Enter name" type="text" />
              </div>
              <div className="relative">
                <label className="font-label-caps text-[10px] text-on-surface-variant uppercase">Email Address</label>
                <input className="w-full bg-transparent border-b-2 border-on-background py-3 focus:outline-none focus:border-primary-container transition-colors font-headline-md text-lg rounded-none" placeholder="Enter email" type="email" />
              </div>
              <div className="relative">
                <label className="font-label-caps text-[10px] text-on-surface-variant uppercase">Message</label>
                <textarea className="w-full bg-transparent border-b-2 border-on-background py-3 focus:outline-none focus:border-primary-container transition-colors font-headline-md text-lg rounded-none resize-none" placeholder="How can we help?" rows="3"></textarea>
              </div>
              <button className="w-full bg-on-background text-paper-white py-5 font-button-text text-button-text uppercase tracking-widest hover:bg-primary-container transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
      {/*  */}
      <footer className="snap-start bg-primary-container text-white py-section-gap border-t border-on-surface overflow-hidden">
        {/* Marquee Section */}
        <div className="w-full overflow-hidden border-b border-white/20 pb-12 mb-12">
          <div className="flex w-max animate-marquee">
            {[1, 2].map((_, i) => (
              <div key={i} className="flex items-center gap-12 whitespace-nowrap shrink-0 pr-12">
                <span className="font-display-lg text-[64px] md:text-[100px] uppercase opacity-90">CRUSH. CRAVE. REPEAT.</span>
                <span className="font-display-lg text-[64px] md:text-[100px] uppercase opacity-50">•</span>
                <span className="font-display-lg text-[64px] md:text-[100px] uppercase opacity-90">CRUSH. CRAVE. REPEAT.</span>
                <span className="font-display-lg text-[64px] md:text-[100px] uppercase opacity-50">•</span>
                <span className="font-display-lg text-[64px] md:text-[100px] uppercase opacity-90">CRUSH. CRAVE. REPEAT.</span>
                <span className="font-display-lg text-[64px] md:text-[100px] uppercase opacity-50">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-container-max mx-auto px-margin-desktop flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="inline-block self-center md:self-start">
            <img alt="Footer Logo" className="w-72 h-72 object-contain mix-blend-screen" loading="lazy" src="Untitled-1.png" />
          </div>

          <div className="flex flex-col items-center md:items-end gap-8">
            <div className="flex gap-6">
              <a className="w-14 h-14 border border-white/30 rounded-full flex items-center justify-center hover:bg-white hover:text-primary-container transition-all" href="#">
                <span className="material-symbols-outlined text-3xl">share</span>
              </a>
              <a className="w-14 h-14 border border-white/30 rounded-full flex items-center justify-center hover:bg-white hover:text-primary-container transition-all" href="#">
                <span className="material-symbols-outlined text-3xl">video_library</span>
              </a>
              <a className="w-14 h-14 border border-white/30 rounded-full flex items-center justify-center hover:bg-white hover:text-primary-container transition-all" href="#">
                <span className="material-symbols-outlined text-3xl">camera</span>
              </a>
              <a className="w-14 h-14 border border-white/30 rounded-full flex items-center justify-center hover:bg-white hover:text-primary-container transition-all" href="#">
                <span className="material-symbols-outlined text-3xl">alternate_email</span>
              </a>
            </div>
            <p className="font-body-md text-white/70 text-center md:text-right">© 2024 Simp's Cafe. Crafted with Modern Heritage.</p>
          </div>
        </div>
      </footer>


    </div>
  );
}

export default App;
