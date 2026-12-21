import {useCardMotion,useOrderMotion} from './motion'
import React,{useState} from "react"
import settings from "../menu.json"
const dishes=Object.fromEntries(settings.items.map(i=>[i.id,i]))
export function Header({count,open}){
const [expanded,setExpanded]=useState(false)
return (<>
<header className="sticky top-0 z-40 px-gutter-md lg:px-page-margin-desktop pt-gutter-md">
    <nav onKeyDown={e=>{if(e.key==="Escape")setExpanded(false)}} onClick={e=>{if(e.target.closest("a"))setExpanded(false)}} aria-label="Primary navigation" className={(expanded?"expanded ":"")+"max-w-7xl mx-auto bg-surface border border-outline-variant rounded-sm px-gutter-md lg:px-gutter-xl py-gutter-md shadow-sm flex flex-wrap items-center justify-between gap-gutter-md"}>
      <a href="index.html#home" className="flex items-baseline gap-gutter-sm group shrink-0">
        <span data-design-text-token="headline-md" className="font-headline text-headline-md text-secondary tracking-tight">Cafe Diaries</span>
        <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">Amar Colony</span>
      </a>

      <ul className="hidden lg:flex items-center gap-gutter-xl">
        <li><a href="index.html#home" data-design-text-token="label-lg" className="font-label text-label-lg text-primary border-b border-primary pb-1">Home</a></li>
        <li><a href="menu.html" data-design-text-token="label-lg" className="font-label text-label-lg text-secondary hover:text-primary transition-colors duration-state-change">Our Menu</a></li>
        <li><a href="index.html#our-story" data-design-text-token="label-lg" className="font-label text-label-lg text-secondary hover:text-primary transition-colors duration-state-change">Our Story</a></li>
        <li><a href="index.html#visit-us" data-design-text-token="label-lg" className="font-label text-label-lg text-secondary hover:text-primary transition-colors duration-state-change">Visit Us</a></li>
      </ul>

      <div className="flex items-center gap-gutter-md shrink-0">
        <button type="button" onClick={open} id="nav-bag-btn" aria-label={"Open shopping bag, "+count+" items"} className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-secondary hover:bg-surface-container transition-colors duration-state-change">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 7h16l1 15H3zM8 10V6a4 4 0 0 1 8 0v4"/></svg></span>
          <span id="bag-count-badge" data-design-text-token="label-sm" className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-on-primary font-label text-label-sm flex items-center justify-center tabular-nums">{count}</span>
        </button>
        <a href="menu.html" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-sm rounded-sm font-label text-label-lg uppercase tracking-wider whitespace-nowrap hover:bg-secondary transition-colors duration-state-change">
          <span data-design-text-token="label-lg">Order Now</span>
        </a>
      </div>
    <button id="toggle" aria-label="Navigation" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>☰</button></nav>
  </header>
</>)
}
export function Home({change,added}){

return (<>
<main id="home">
    
    <section className="relative max-w-7xl mx-auto px-gutter-md lg:px-page-margin-desktop pt-section-sm pb-section-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg relative z-20">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-8 h-px bg-accent"></span>
            <span data-design-text-token="handwritten-lg" className="font-handwritten text-handwritten-lg text-primary">Chapter 01 — The Good Times</span>
          </div>

          <h1 data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface text-balance">
            Every Bite Has a Story.
          </h1>

          <p data-design-text-token="body-lg" className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            From your first sip of coffee to your last bite of dessert, discover a little chapter of happiness at Cafe Diaries.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a href="menu.html" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider whitespace-nowrap hover:bg-secondary transition-colors duration-state-change">
              <span data-design-text-token="label-lg">Explore Our Menu</span>
            </a>
            <a href="index.html#visit-us" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" className="inline-flex items-center justify-center gap-gutter-sm bg-transparent text-secondary border border-secondary px-gutter-xl py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider whitespace-nowrap hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change">
              <span data-design-text-token="label-lg">Visit Our Café</span>
            </a>
          </div>

          <div className="pt-gutter-md border-t border-outline-variant flex items-center gap-gutter-lg">
            <div>
              <p data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Amar Colony Market</p>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface">Call to confirm hours · New Delhi</p>
            </div>
            <span className="h-8 w-px bg-outline-variant"></span>
            <div>
              <p data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Direct Ordering</p>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface"><a href="https://wa.me/919953906393">WhatsApp +91 9953906393</a></p>
            </div>
          </div>
        </div>

        
        <div className="col-span-7 relative min-h-[540px]" aria-label="Editorial coffee, pasta, dessert, and vintage diary composition">
          
          <div data-layer="coffee-stain" className="coffee-ring absolute -top-6 right-12 w-72 h-72 rounded-full pointer-events-none z-0"></div>
          <div data-layer="linen-napkin" className="absolute bottom-6 left-10 w-80 h-64 bg-surface-container border border-outline-variant rounded-xs rotate-2 pointer-events-none z-0"></div>

          
          <figure data-layer="vintage-diary" className="absolute top-12 left-4 w-72 bg-surface-container-lowest p-gutter-sm border border-outline-variant shadow-md -rotate-3 z-10">
            <img src="images/image_1.webp" alt="Partially opened vintage linen diary with brass pen" className="w-full h-48 object-cover" />
            <figcaption className="pt-gutter-xs flex items-center justify-between">
              <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">Page 01 · Morning notes</span>
            </figcaption>
          </figure>

          
          <figure data-layer="pasta-plate" className="absolute top-0 right-4 w-80 bg-surface-container-lowest p-gutter-sm border border-outline-variant shadow-lg rotate-2 z-20">
            <img src="images/image_2.webp" alt="Plate of creamy pink sauce pasta with fresh basil" className="w-full h-56 object-cover" />
          </figure>

          
          <figure data-layer="coffee-cup" className="absolute bottom-8 left-40 w-60 h-60 rounded-full bg-surface-container-lowest p-gutter-xs border border-outline-variant shadow-xl z-30 overflow-hidden">
            <img src="images/image_3.webp" alt="Large ceramic cappuccino cup with rosetta latte art" className="w-full h-full object-cover rounded-full" />
          </figure>

          
          <div data-layer="steam" className="absolute bottom-64 left-64 flex gap-gutter-sm opacity-60 pointer-events-none z-30" aria-hidden="true">
            <svg width="48" height="64" viewBox="0 0 48 64" fill="none">
              <path d="M14 58C10 44 22 36 16 20C12 10 18 4 18 4" stroke="#C49A6C" strokeWidth="1.5" stroke-linecap="round"></path>
              <path d="M30 58C26 42 38 34 32 18C28 8 34 2 34 2" stroke="#C49A6C" strokeWidth="1.5" stroke-linecap="round"></path>
            </svg>
          </div>

          
          <figure data-layer="dessert" className="absolute bottom-4 right-0 w-48 bg-surface-container-lowest p-gutter-xs border border-outline-variant shadow-lg -rotate-2 z-30">
            <img src="images/image_4.webp" alt="Rich dark chocolate dessert tart" className="w-full h-36 object-cover" />
          </figure>

          
          <div data-layer="coffee-beans" className="absolute top-6 left-72 pointer-events-none z-30" aria-hidden="true">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <ellipse cx="18" cy="20" rx="7" ry="10" transform="rotate(-25 18 20)" fill="#3D261C"></ellipse>
              <path d="M15 12C18 18 17 24 21 28" stroke="#C49A6C" strokeWidth="1.2"></path>
              <ellipse cx="44" cy="40" rx="6" ry="9" transform="rotate(30 44 40)" fill="#3D261C"></ellipse>
              <path d="M46 33C43 38 44 43 41 47" stroke="#C49A6C" strokeWidth="1.2"></path>
            </svg>
          </div>

          
          <div className="absolute bottom-0 left-6 bg-surface-container-low border border-outline-variant px-gutter-md py-gutter-xs shadow-sm -rotate-2 z-40">
            <span data-design-text-token="handwritten-lg" className="font-handwritten text-handwritten-lg text-primary">“Life happens. Coffee helps.”</span>
          </div>
        </div>
      </div>
    </section>

    
    <section aria-label="Café highlights" className="border-y border-outline-variant bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-page-margin-desktop py-gutter-lg grid grid-cols-5 gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">♨</span>
          <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Freshly Prepared Food</span>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">☕</span>
          <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Coffee &amp; Conversations</span>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">♧</span>
          <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Cozy Dining</span>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">⚿</span>
          <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Books &amp; Board Games</span>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">◇</span>
          <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Takeaway &amp; Delivery</span>
        </div>
      </div>
    </section>

    
    <section id="menu-categories" className="max-w-7xl mx-auto px-page-margin-desktop py-section-lg">
      <div className="flex items-end justify-between gap-gutter-lg mb-gutter-xl">
        <div>
          <span data-design-text-token="handwritten-md" className="font-handwritten text-handwritten-md text-primary block mb-gutter-xs">Chapter 02 — Table of Contents</span>
          <h2 data-design-text-token="display-md" className="font-display text-display-md text-on-surface text-balance">Something Delicious on Every Page.</h2>
        </div>
        <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant max-w-sm text-pretty">
          Select a chapter below to jump directly to your craving in our full digital diary menu.
        </p>
      </div>

      <div className="grid grid-cols-7 gap-gutter-md">
        <a href="menu.html?cat=1" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="group flex flex-col items-center text-center gap-gutter-sm p-gutter-sm rounded-sm hover:bg-surface-container transition-colors duration-state-change">
          <div className="w-32 h-32 rounded-full border border-outline-variant p-1 bg-surface-container-lowest overflow-hidden">
            <img loading="lazy" src="images/image_3.webp" alt="Coffee and Beverages" className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-state-change" />
          </div>
          <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">01 · Brews</span>
          <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">Coffee &amp; Beverages</h3>
        </a>

        <a href="menu.html?cat=2" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="group flex flex-col items-center text-center gap-gutter-sm p-gutter-sm rounded-sm hover:bg-surface-container transition-colors duration-state-change">
          <div className="w-32 h-32 rounded-full border border-outline-variant p-1 bg-surface-container-lowest overflow-hidden">
            <img loading="lazy" src="images/image_5.webp" alt="Pasta and Pizza" className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-state-change" />
          </div>
          <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">02 · Italian</span>
          <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">Pasta &amp; Pizza</h3>
        </a>

        <a href="menu.html?cat=3" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="group flex flex-col items-center text-center gap-gutter-sm p-gutter-sm rounded-sm hover:bg-surface-container transition-colors duration-state-change">
          <div className="w-32 h-32 rounded-full border border-outline-variant p-1 bg-surface-container-lowest overflow-hidden">
            <img loading="lazy" src="images/image_6.webp" alt="Burgers and Sandwiches" className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-state-change" />
          </div>
          <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">03 · Handhelds</span>
          <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">Burgers &amp; Sandwiches</h3>
        </a>

        <a href="menu.html?cat=4" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="group flex flex-col items-center text-center gap-gutter-sm p-gutter-sm rounded-sm hover:bg-surface-container transition-colors duration-state-change">
          <div className="w-32 h-32 rounded-full border border-outline-variant p-1 bg-surface-container-lowest overflow-hidden">
            <img loading="lazy" src="images/image_7.webp" alt="Starters and Snacks" className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-state-change" />
          </div>
          <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">04 · Small Plates</span>
          <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">Starters &amp; Snacks</h3>
        </a>

        <a href="menu.html?cat=5" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="group flex flex-col items-center text-center gap-gutter-sm p-gutter-sm rounded-sm hover:bg-surface-container transition-colors duration-state-change">
          <div className="w-32 h-32 rounded-full border border-outline-variant p-1 bg-surface-container-lowest overflow-hidden">
            <img loading="lazy" src="images/image_8.webp" alt="Continental Mains" className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-state-change" />
          </div>
          <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">05 · Comfort</span>
          <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">Continental Mains</h3>
        </a>

        <a href="menu.html?cat=6" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="group flex flex-col items-center text-center gap-gutter-sm p-gutter-sm rounded-sm hover:bg-surface-container transition-colors duration-state-change">
          <div className="w-32 h-32 rounded-full border border-outline-variant p-1 bg-surface-container-lowest overflow-hidden">
            <img loading="lazy" src="images/image_9.webp" alt="Chinese" className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-state-change" />
          </div>
          <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">06 · Wok</span>
          <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">Chinese</h3>
        </a>

        <a href="menu.html?cat=7" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="group flex flex-col items-center text-center gap-gutter-sm p-gutter-sm rounded-sm hover:bg-surface-container transition-colors duration-state-change">
          <div className="w-32 h-32 rounded-full border border-outline-variant p-1 bg-surface-container-lowest overflow-hidden">
            <img loading="lazy" src="images/image_10.webp" alt="Desserts" className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-state-change" />
          </div>
          <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">07 · Sweet Finale</span>
          <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">Desserts</h3>
        </a>
      </div>
    </section>

    
    <section id="signature-dishes" className="bg-surface-container-low border-y border-outline-variant py-section-lg">
      <div className="max-w-7xl mx-auto px-page-margin-desktop">
        <div className="flex items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div>
            <span data-design-text-token="handwritten-md" className="font-handwritten text-handwritten-md text-primary block mb-gutter-xs">Chapter 03 — Reader Favorites</span>
            <h2 data-design-text-token="display-md" className="font-display text-display-md text-on-surface text-balance">The Pages Everyone Loves.</h2>
            <p data-design-text-token="body-lg" className="font-body text-body-lg text-on-surface-variant mt-gutter-sm max-w-prose">
              Discover some of our favorite flavors, made for every kind of craving.
            </p>
          </div>
          <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant">*Demo prices in INR</span>
        </div>

        
        <div className="grid grid-cols-12 gap-gutter-xl mb-gutter-xl items-stretch">
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="col-span-7 bg-surface-container-lowest border border-outline-variant p-gutter-lg rounded-xs flex flex-col justify-between gap-gutter-md">
            <div className="grid grid-cols-12 gap-gutter-lg items-center">
              <div className="col-span-7 overflow-hidden">
                <img loading="lazy" src={dishes[1].img} alt="Pink Sauce Pasta" className="w-full h-72 object-cover" />
              </div>
              <div className="col-span-5 flex flex-col gap-gutter-sm">
                <span data-design-text-token="handwritten-md" className="font-handwritten text-handwritten-md text-primary">Most ordered</span>
                <div className="flex items-center gap-gutter-sm">
                  <span className="inline-flex items-center justify-center w-4 h-4 border border-veg rounded-xs" aria-label="Vegetarian"><span className="w-2 h-2 rounded-full bg-veg"></span></span>
                  <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">{dishes[1].name}</h3>
                </div>
                <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant">Penne tossed in velvety tomato-cream sauce with roasted garlic, herbs, and parmesan.</p>
                <div className="pt-gutter-md flex items-center justify-between border-t border-outline-variant mt-gutter-sm">
                  <span data-design-text-token="title-md" className="font-body text-title-md text-on-surface tabular-nums">₹{dishes[1].price}*</span>
                  <button disabled={!dishes[1].available} onClick={()=>change(1,1)} data-add="1" type="button" className="add-to-bag-btn inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary transition-colors duration-state-change">
                    <span data-design-text-token="label-lg">{!dishes[1].available?"Unavailable":added===1?"Added":"Add to Bag"}</span>
                  </button>
                </div>
              </div>
            </div>
          </article>

          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="col-span-5 bg-surface-container-lowest border border-outline-variant p-gutter-lg rounded-xs flex flex-col justify-between gap-gutter-md">
            <div>
              <img loading="lazy" src={dishes[2].img} alt="Baked Mac and Cheese" className="w-full h-52 object-cover mb-gutter-md" />
              <div className="flex items-start justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="inline-flex items-center justify-center w-4 h-4 border border-veg rounded-xs" aria-label="Vegetarian"><span className="w-2 h-2 rounded-full bg-veg"></span></span>
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">{dishes[2].name}</h3>
                </div>
                <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface tabular-nums">₹{dishes[2].price}*</span>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant mt-gutter-xs">Comforting three-cheese macaroni baked under a golden herb crust.</p>
            </div>
            <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
              <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">Oven-fresh comfort</span>
              <button disabled={!dishes[2].available} onClick={()=>change(2,1)} data-add="2" type="button" className="add-to-bag-btn inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">{!dishes[2].available?"Unavailable":added===2?"Added":"Add to Bag"}</span>
              </button>
            </footer>
          </article>
        </div>

        
        <div className="grid grid-cols-3 gap-gutter-lg mb-gutter-xl items-stretch">
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container-lowest border border-outline-variant p-gutter-md rounded-xs flex flex-col justify-between gap-gutter-md">
            <div>
              <img loading="lazy" src={dishes[4].img} alt="Cigar Rolls" className="w-full h-48 object-cover mb-gutter-md" />
              <div className="flex items-start justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="inline-flex items-center justify-center w-4 h-4 border border-veg rounded-xs" aria-label="Vegetarian"><span className="w-2 h-2 rounded-full bg-veg"></span></span>
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">{dishes[4].name}</h3>
                </div>
                <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface tabular-nums">₹{dishes[4].price}*</span>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant mt-gutter-xs">Crisp golden rolls stuffed with spiced veggies and cheese, served with house dip.</p>
            </div>
            <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
              <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">Table starter</span>
              <button disabled={!dishes[4].available} onClick={()=>change(4,1)} data-add="4" type="button" className="add-to-bag-btn inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">{!dishes[4].available?"Unavailable":added===4?"Added":"Add to Bag"}</span>
              </button>
            </footer>
          </article>

          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container-lowest border border-outline-variant p-gutter-md rounded-xs flex flex-col justify-between gap-gutter-md">
            <div>
              <img loading="lazy" src={dishes[6].img} alt="Truffle Chocolate Shake" className="w-full h-48 object-cover mb-gutter-md" />
              <div className="flex items-start justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="inline-flex items-center justify-center w-4 h-4 border border-veg rounded-xs" aria-label="Vegetarian"><span className="w-2 h-2 rounded-full bg-veg"></span></span>
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">{dishes[6].name}</h3>
                </div>
                <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface tabular-nums">₹{dishes[6].price}*</span>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant mt-gutter-xs">Thick dark chocolate truffle blended silky smooth with cocoa shavings.</p>
            </div>
            <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
              <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">Rich &amp; velvety</span>
              <button disabled={!dishes[6].available} onClick={()=>change(6,1)} data-add="6" type="button" className="add-to-bag-btn inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">{!dishes[6].available?"Unavailable":added===6?"Added":"Add to Bag"}</span>
              </button>
            </footer>
          </article>

          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container-lowest border border-outline-variant p-gutter-md rounded-xs flex flex-col justify-between gap-gutter-md">
            <div>
              <img loading="lazy" src={dishes[7].img} alt="Nutella Frappe" className="w-full h-48 object-cover mb-gutter-md" />
              <div className="flex items-start justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="inline-flex items-center justify-center w-4 h-4 border border-veg rounded-xs" aria-label="Vegetarian"><span className="w-2 h-2 rounded-full bg-veg"></span></span>
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">{dishes[7].name}</h3>
                </div>
                <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface tabular-nums">₹{dishes[7].price}*</span>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant mt-gutter-xs">Chilled espresso and hazelnut chocolate spun with crushed ice and cream.</p>
            </div>
            <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
              <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">Chilled favorite</span>
              <button disabled={!dishes[7].available} onClick={()=>change(7,1)} data-add="7" type="button" className="add-to-bag-btn inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">{!dishes[7].available?"Unavailable":added===7?"Added":"Add to Bag"}</span>
              </button>
            </footer>
          </article>
        </div>

        
        <div className="grid grid-cols-4 gap-gutter-lg mb-gutter-xl items-stretch">
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container-lowest border border-outline-variant p-gutter-md rounded-xs flex flex-col justify-between gap-gutter-sm">
            <div>
              <img loading="lazy" src={dishes[9].img} alt="Grilled Cottage Steak" className="w-full h-40 object-cover mb-gutter-sm" />
              <div className="flex items-start justify-between gap-gutter-xs">
                <div className="flex items-center gap-gutter-xs">
                  <span className="inline-flex items-center justify-center w-4 h-4 border border-veg rounded-xs shrink-0" aria-label="Vegetarian"><span className="w-2 h-2 rounded-full bg-veg"></span></span>
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">{dishes[9].name}</h3>
                </div>
                <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface tabular-nums">₹{dishes[9].price}*</span>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant mt-gutter-xs">Herb-marinated paneer steak with mashed potatoes and pepper jus.</p>
            </div>
            <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-end">
              <button disabled={!dishes[9].available} onClick={()=>change(9,1)} data-add="9" type="button" className="add-to-bag-btn inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">{!dishes[9].available?"Unavailable":added===9?"Added":"Add to Bag"}</span>
              </button>
            </footer>
          </article>

          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container-lowest border border-outline-variant p-gutter-md rounded-xs flex flex-col justify-between gap-gutter-sm">
            <div>
              <img loading="lazy" src={dishes[5].img} alt="Peri Peri Fries" className="w-full h-40 object-cover mb-gutter-sm" />
              <div className="flex items-start justify-between gap-gutter-xs">
                <div className="flex items-center gap-gutter-xs">
                  <span className="inline-flex items-center justify-center w-4 h-4 border border-veg rounded-xs shrink-0" aria-label="Vegetarian"><span className="w-2 h-2 rounded-full bg-veg"></span></span>
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">{dishes[5].name}</h3>
                </div>
                <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface tabular-nums">₹{dishes[5].price}*</span>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant mt-gutter-xs">Hand-cut crispy fries dusted in smoky peri peri spice with garlic aioli.</p>
            </div>
            <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-end">
              <button disabled={!dishes[5].available} onClick={()=>change(5,1)} data-add="5" type="button" className="add-to-bag-btn inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">{!dishes[5].available?"Unavailable":added===5?"Added":"Add to Bag"}</span>
              </button>
            </footer>
          </article>

          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container-lowest border border-outline-variant p-gutter-md rounded-xs flex flex-col justify-between gap-gutter-sm">
            <div>
              <img loading="lazy" src={dishes[12].img} alt="Brownie and Nutella Crepe" className="w-full h-40 object-cover mb-gutter-sm" />
              <div className="flex items-start justify-between gap-gutter-xs">
                <div className="flex items-center gap-gutter-xs">
                  <span className="inline-flex items-center justify-center w-4 h-4 border border-veg rounded-xs shrink-0" aria-label="Vegetarian"><span className="w-2 h-2 rounded-full bg-veg"></span></span>
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">{dishes[12].name}</h3>
                </div>
                <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface tabular-nums">₹{dishes[12].price}*</span>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant mt-gutter-xs">Warm French crepe folded with fudgy brownie pieces and Nutella drizzle.</p>
            </div>
            <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-end">
              <button disabled={!dishes[12].available} onClick={()=>change(12,1)} data-add="12" type="button" className="add-to-bag-btn inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">{!dishes[12].available?"Unavailable":added===12?"Added":"Add to Bag"}</span>
              </button>
            </footer>
          </article>

          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container-lowest border border-outline-variant p-gutter-md rounded-xs flex flex-col justify-between gap-gutter-sm">
            <div>
              <img loading="lazy" src={dishes[8].img} alt="Cold Brew Coffee" className="w-full h-40 object-cover mb-gutter-sm" />
              <div className="flex items-start justify-between gap-gutter-xs">
                <div className="flex items-center gap-gutter-xs">
                  <span className="inline-flex items-center justify-center w-4 h-4 border border-veg rounded-xs shrink-0" aria-label="Vegetarian"><span className="w-2 h-2 rounded-full bg-veg"></span></span>
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">{dishes[8].name}</h3>
                </div>
                <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface tabular-nums">₹{dishes[8].price}*</span>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant mt-gutter-xs">Slow-steeped 18-hour single-origin brew served crisp over clear ice.</p>
            </div>
            <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-end">
              <button disabled={!dishes[8].available} onClick={()=>change(8,1)} data-add="8" type="button" className="add-to-bag-btn inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">{!dishes[8].available?"Unavailable":added===8?"Added":"Add to Bag"}</span>
              </button>
            </footer>
          </article>
        </div>

        <div className="flex justify-center">
          <a href="menu.html" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" className="inline-flex items-center justify-center gap-gutter-sm bg-transparent text-secondary border border-secondary px-gutter-xl py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change">
            <span data-design-text-token="label-lg">View Full Menu</span>
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>

    
    <section className="max-w-7xl mx-auto px-page-margin-desktop py-section-lg">
      <div className="grid grid-cols-12 gap-gutter-xl items-center">
        <div className="col-span-5 flex flex-col gap-gutter-md">
          <span data-design-text-token="handwritten-md" className="font-handwritten text-handwritten-md text-primary">Chapter 04 — The Atmosphere</span>
          <h2 data-design-text-token="display-md" className="font-display text-display-md text-on-surface text-balance">More Than Just a Café.</h2>
          <p data-design-text-token="body-lg" className="font-body text-body-lg text-on-surface-variant text-pretty">
            Settle into sunlit corners made for unhurried coffee with friends, casual dates, stacks of books, and classic board games.
          </p>
          <p data-design-text-token="handwritten-lg" className="font-handwritten text-handwritten-lg text-primary pt-gutter-sm">
            “Some moments deserve their own page.”
          </p>
          <ul className="grid grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
            <li data-design-text-token="body-md" className="font-body text-body-md text-on-surface flex items-center gap-gutter-xs"><span className="material-symbols-outlined text-primary text-body-lg" aria-hidden="true">✓</span>Cozy café interiors</li>
            <li data-design-text-token="body-md" className="font-body text-body-md text-on-surface flex items-center gap-gutter-xs"><span className="material-symbols-outlined text-primary text-body-lg" aria-hidden="true">✓</span>Coffee with friends</li>
            <li data-design-text-token="body-md" className="font-body text-body-md text-on-surface flex items-center gap-gutter-xs"><span className="material-symbols-outlined text-primary text-body-lg" aria-hidden="true">✓</span>Books &amp; board games</li>
            <li data-design-text-token="body-md" className="font-body text-body-md text-on-surface flex items-center gap-gutter-xs"><span className="material-symbols-outlined text-primary text-body-lg" aria-hidden="true">✓</span>Comfortable dining</li>
          </ul>
        </div>

        <div className="col-span-7 grid grid-cols-12 gap-gutter-md items-start">
          <figure className="col-span-7 bg-surface-container-lowest border border-outline-variant p-gutter-sm shadow-md">
            <img loading="lazy" src="images/image_17.webp" alt="Sunlit café interior mood with wooden tables and bookshelves" className="w-full h-80 object-cover" />
            <figcaption className="pt-gutter-xs">
              <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-on-surface-variant">Warm corners &amp; afternoon light (atmospheric inspiration)</span>
            </figcaption>
          </figure>
          <figure className="col-span-5 bg-surface-container-lowest border border-outline-variant p-gutter-sm shadow-md mt-gutter-xl">
            <img loading="lazy" src="images/image_18.webp" alt="Two ceramic lattes beside an open book and chess board" className="w-full h-64 object-cover" />
            <figcaption className="pt-gutter-xs">
              <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">Books, chess &amp; second cups</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    
    <section className="bg-surface-container-low border-y border-outline-variant py-section-lg">
      <div className="max-w-7xl mx-auto px-page-margin-desktop">
        <div className="mb-gutter-xl">
          <span data-design-text-token="handwritten-md" className="font-handwritten text-handwritten-md text-primary block mb-gutter-xs">Chapter 05 — Ways to Enjoy</span>
          <h2 data-design-text-token="display-md" className="font-display text-display-md text-on-surface">Good Food, Wherever You Are.</h2>
        </div>

        <div className="grid grid-cols-3 gap-gutter-lg items-stretch">
          <article className="bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div>
              <img loading="lazy" src="images/image_17.webp" alt="Dine-in experience" className="w-full h-56 object-cover mb-gutter-md" />
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">DINE-IN</span>
              <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface mt-gutter-xs">At Our Table</h3>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant mt-gutter-xs">Enjoy your favorite food and coffee in a comfortable café setting.</p>
            </div>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div>
              <img loading="lazy" src="images/image_19.webp" alt="Takeaway café bag and coffee cup" className="w-full h-56 object-cover mb-gutter-md" />
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">TAKEAWAY</span>
              <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface mt-gutter-xs">Ready to Collect</h3>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant mt-gutter-xs">Choose your favorite dishes and collect your order directly from Amar Colony.</p>
            </div>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div>
              <img loading="lazy" src="images/image_11.webp" alt="Home delivery via WhatsApp" className="w-full h-56 object-cover mb-gutter-md" />
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">HOME DELIVERY</span>
              <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface mt-gutter-xs">Delivered to Your Door</h3>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant mt-gutter-xs">Order from our menu and share your delivery details directly through WhatsApp.</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    
    <section id="our-story" className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin-desktop py-section-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6">
          <figure className="bg-surface-container-lowest border border-outline-variant p-gutter-md shadow-md">
            <img loading="lazy" src="images/image_20.webp" alt="Barista pouring latte art in warm morning light" className="w-full h-[460px] object-cover" />
          </figure>
        </div>
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg lg:pl-gutter-lg">
          <span data-design-text-token="handwritten-md" className="font-handwritten text-handwritten-md text-primary">Chapter 06 — Our Story</span>
          <h2 data-design-text-token="display-md" className="font-display text-display-md text-on-surface text-balance">A Little Café. A Lot of Memories.</h2>
          <p data-design-text-token="body-lg" className="font-body text-body-lg text-on-surface-variant text-pretty">
            Cafe Diaries is a place for good food, meaningful conversations and everyday moments worth remembering. Whether you&#39;re catching up with friends or enjoying a quiet cup of coffee, there&#39;s always another chapter waiting to be written.
          </p>
          <div className="pt-gutter-md border-t border-outline-variant">
            <span data-design-text-token="handwritten-lg" className="font-handwritten text-handwritten-lg text-primary">Good food. Great coffee. Beautiful memories.</span>
          </div>
        </div>
      </div>
    </section>

    
    <section className="bg-surface-container-low border-y border-outline-variant py-section-lg">
      <div className="max-w-7xl mx-auto px-page-margin-desktop">
        <div className="flex items-end justify-between mb-gutter-xl">
          <div>
            <span data-design-text-token="handwritten-md" className="font-handwritten text-handwritten-md text-primary block mb-gutter-xs">Chapter 07 — Polaroids &amp; Snapshots</span>
            <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">From the Cafe Diaries Table.</h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-gutter-md">
          <figure className="col-span-4 bg-surface-container-lowest border border-outline-variant p-gutter-sm">
            <img loading="lazy" src="images/image_17.webp" alt="Café interior atmosphere" className="w-full h-64 object-cover" />
            <figcaption className="pt-gutter-xs"><span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-on-surface-variant">Cozy interior</span></figcaption>
          </figure>
          <figure className="col-span-3 bg-surface-container-lowest border border-outline-variant p-gutter-sm">
            <img loading="lazy" src="images/image_3.webp" alt="Coffee cup" className="w-full h-64 object-cover" />
            <figcaption className="pt-gutter-xs"><span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-on-surface-variant">Morning coffee</span></figcaption>
          </figure>
          <figure className="col-span-5 bg-surface-container-lowest border border-outline-variant p-gutter-sm">
            <img loading="lazy" src="images/image_11.webp" alt="Creamy pasta" className="w-full h-64 object-cover" />
            <figcaption className="pt-gutter-xs"><span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-on-surface-variant">Signature pasta</span></figcaption>
          </figure>
          <figure className="col-span-5 bg-surface-container-lowest border border-outline-variant p-gutter-sm">
            <img loading="lazy" src="images/image_18.webp" alt="Books and board games" className="w-full h-56 object-cover" />
            <figcaption className="pt-gutter-xs"><span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-on-surface-variant">Books &amp; board games</span></figcaption>
          </figure>
          <figure className="col-span-4 bg-surface-container-lowest border border-outline-variant p-gutter-sm">
            <img loading="lazy" src="images/image_10.webp" alt="Desserts" className="w-full h-56 object-cover" />
            <figcaption className="pt-gutter-xs"><span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-on-surface-variant">Sweet desserts</span></figcaption>
          </figure>
          <figure className="col-span-3 bg-surface-container-lowest border border-outline-variant p-gutter-sm">
            <img loading="lazy" src="images/image_20.webp" alt="Dining atmosphere" className="w-full h-56 object-cover" />
            <figcaption className="pt-gutter-xs"><span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-on-surface-variant">Freshly brewed</span></figcaption>
          </figure>
        </div>
      </div>
    </section>

    
    <section id="visit-us" className="max-w-7xl mx-auto px-page-margin-desktop py-section-lg">
      <div className="grid grid-cols-12 gap-gutter-xl items-center">
        <div className="col-span-5 flex flex-col gap-gutter-md">
          <span data-design-text-token="handwritten-md" className="font-handwritten text-handwritten-md text-primary">Chapter 08 — Find Us</span>
          <h2 data-design-text-token="display-md" className="font-display text-display-md text-on-surface">Your Next Chapter Starts Here.</h2>

          <div className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-outline-variant">
            <div>
              <p data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Address</p>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-on-surface">
                Cafe Diaries<br />
                First &amp; Second Floor, C 32, Block C, Amar Colony Market,<br />
                New Delhi, Delhi 110024, India.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-gutter-md">
              <div>
                <p data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Phone / WhatsApp</p>
                <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface tabular-nums">+91 9953906393</p>
              </div>
              <div>
                <p data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">Hours</p>
                <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface">Call to confirm hours</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm">
            <a href="https://www.google.com/maps/dir/?api=1&amp;destination=Cafe+Diaries+C+32+Amar+Colony+Market+New+Delhi" target="_blank" rel="noopener" className="inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary transition-colors duration-state-change">
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">↗</span>
              <span data-design-text-token="label-lg">Get Directions</span>
            </a>
            <a href="tel:+919953906393" className="inline-flex items-center gap-gutter-xs border border-secondary text-secondary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change">
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">☎</span>
              <span data-design-text-token="label-lg">Call Now</span>
            </a>
            <a href="https://wa.me/919953906393" target="_blank" rel="noopener" className="inline-flex items-center gap-gutter-xs border border-secondary text-secondary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change">
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">✉</span>
              <span data-design-text-token="label-lg">WhatsApp Us</span>
            </a>
            <a href="menu.html" className="inline-flex items-center gap-gutter-xs border border-primary text-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-state-change">
              <span data-design-text-token="label-lg">Order Food</span>
            </a>
          </div>
        </div>

        
        <div className="col-span-7 bg-surface-container border border-outline-variant p-gutter-lg rounded-xs relative min-h-[360px] flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
            <span data-design-text-token="label-lg" className="font-label text-label-lg text-secondary uppercase tracking-wider">Amar Colony Market · Block C</span>
            <span data-design-text-token="handwritten-sm" className="font-handwritten text-handwritten-sm text-primary">New Delhi · 110024</span>
          </div>
          <div className="my-auto py-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-sm">
            <div className="w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">⌖</span>
            </div>
            <p data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">Cafe Diaries — C 32, Amar Colony</p>
            <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant">First &amp; Second Floor · Lajpat Nagar IV, New Delhi</p>
          </div>
          <div className="flex items-center justify-between border-t border-outline-variant pt-gutter-sm">
            <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant">Google Maps Preview</span>
            <a href="https://www.google.com/maps/dir/?api=1&amp;destination=Cafe+Diaries+C+32+Amar+Colony+Market+New+Delhi" target="_blank" rel="noopener" data-design-text-token="label-lg" className="font-label text-label-lg text-primary underline">Open in Google Maps</a>
          </div>
        </div>
      </div>
    </section>

    
    <section className="bg-primary text-on-primary py-section-lg relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-page-margin-desktop text-center flex flex-col items-center gap-gutter-lg relative z-10">
        <span data-design-text-token="handwritten-lg" className="font-handwritten text-handwritten-lg text-accent">Ready to order?</span>
        <h2 data-design-text-token="display-lg" className="font-display text-display-lg text-on-primary text-balance">Make Today Delicious.</h2>
        <p data-design-text-token="body-lg" className="font-body text-body-lg text-on-primary opacity-90 max-w-prose">
          Your favorite café flavors are just a few clicks away.
        </p>
        <div className="flex items-center gap-gutter-md pt-gutter-sm">
          <a href="menu.html" className="bg-surface text-primary px-gutter-xl py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-surface-container transition-colors duration-state-change">
            <span data-design-text-token="label-lg">Order Now</span>
          </a>
          <a href="https://wa.me/919953906393" target="_blank" rel="noopener" className="border border-on-primary text-on-primary px-gutter-xl py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors duration-state-change">
            <span data-design-text-token="label-lg">Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  </main>

  
  <footer className="bg-secondary text-on-secondary py-section-sm border-t border-outline-variant">
    <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-outline">
      <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
        <span data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-secondary">Cafe Diaries</span>
        <span data-design-text-token="handwritten-md" className="font-handwritten text-handwritten-md text-accent">Every Bite Has a Story.</span>
        <p data-design-text-token="body-md" className="font-body text-body-md text-on-secondary opacity-80 max-w-sm mt-gutter-xs">
          First &amp; Second Floor, C 32, Block C, Amar Colony Market, New Delhi, Delhi 110024, India.
        </p>
      </div>

      <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
        <h3 data-design-text-token="label-lg" className="font-label text-label-lg uppercase tracking-wider text-accent">Chapters</h3>
        <ul className="flex flex-col gap-gutter-xs">
          <li><a href="index.html#home" data-design-text-token="body-md" className="font-body text-body-md text-on-secondary hover:text-accent">Home</a></li>
          <li><a href="menu.html" data-design-text-token="body-md" className="font-body text-body-md text-on-secondary hover:text-accent">Menu</a></li>
          <li><a href="index.html#our-story" data-design-text-token="body-md" className="font-body text-body-md text-on-secondary hover:text-accent">Our Story</a></li>
          <li><a href="index.html#visit-us" data-design-text-token="body-md" className="font-body text-body-md text-on-secondary hover:text-accent">Visit Us</a></li>
        </ul>
      </div>

      <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
        <h3 data-design-text-token="label-lg" className="font-label text-label-lg uppercase tracking-wider text-accent">Connect</h3>
        <p data-design-text-token="body-md" className="font-body text-body-md text-on-secondary tabular-nums"><a href="tel:+919953906393">Phone: +91 9953906393</a></p>
        <p data-design-text-token="body-md" className="font-body text-body-md text-on-secondary tabular-nums"><a href="https://wa.me/919953906393">WhatsApp: +91 9953906393</a></p>
        <p data-design-text-token="body-md" className="font-body text-body-md text-on-secondary">Email: <a href="mailto:teamcafediaries@gmail.com">teamcafediaries@gmail.com</a></p>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin-desktop pt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
      <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-secondary opacity-75">
        *Reference prices &amp; hours (12 PM – 1 AM) are editable placeholders. Orders are confirmed directly via WhatsApp; customer details are used solely for fulfillment.
      </p>
      <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-secondary opacity-75">Cafe Diaries · New Delhi</p>
    </div>
  </footer>

  
</>)
}
const categories=["All Items","Coffee & Beverages","Pasta & Pizza","Burgers & Sandwiches","Starters","Main Course","Chinese","Desserts"]
export function Menu({cart,change}){
const filters=useOrderMotion(true)
const [cat,setCat]=useState(categories[Number(new URLSearchParams(location.search).get("cat"))]||categories[0])
const [diet,setDiet]=useState("all"),[query,setQuery]=useState("")
const filtered=settings.items.filter(x=>(cat===categories[0]||cat===x.category)&&(diet==="all"||diet===x.diet)&&(x.name+" "+x.desc).toLowerCase().includes(query.trim().toLowerCase()))
return (<>
<main id="menu-root" className="max-w-7xl mx-auto px-page-margin-desktop py-section-sm">
    
    <div className="flex flex-wrap items-end justify-between gap-gutter-lg pb-gutter-xl border-b border-outline-variant">
      <div>
        <span data-design-text-token="handwritten-lg" className="font-handwritten text-handwritten-lg text-primary block mb-gutter-xs">Complete Digital Diary Menu</span>
        <h1 data-design-text-token="display-lg" className="font-display text-display-lg text-on-surface">The Delicious Chapters.</h1>
      </div>
      <div className="flex flex-wrap items-center gap-gutter-md">
        
        <label className="relative flex items-center w-full sm:w-72">
          <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-body-lg" aria-hidden="true">⚲</span>
          <input aria-label="Search food" value={query} onChange={e=>setQuery(e.target.value)} id="menu-search" type="search" placeholder="Search pasta, coffee, crepes..." className="w-full bg-surface-container-lowest border border-outline-variant rounded-sm pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"/>
        </label>

        
        <div className="inline-flex border border-outline-variant rounded-sm bg-surface-container-lowest p-1 gap-1" role="group" aria-label="Dietary filter">
          {["all","veg","non-veg"].map(v=><button key={v} data-diet={v} aria-pressed={diet===v} className={diet===v?"diet-btn bg-primary text-on-primary px-gutter-md py-gutter-xs rounded-xs font-label text-label-lg whitespace-nowrap":"diet-btn text-on-surface px-gutter-md py-gutter-xs rounded-xs font-label text-label-lg hover:bg-surface-container whitespace-nowrap"} onClick={()=>setDiet(v)}>{({"all":"All","veg":"Veg","non-veg":"Non-Veg"})[v]}</button>)}
        </div>
      </div>
    </div>

    
    <p>* Demo prices in INR · Confirm with the café before ordering.</p><nav ref={filters} aria-label="Menu categories" className="flex items-center gap-gutter-sm py-gutter-lg border-b border-outline-variant overflow-x-auto">
      {categories.map(v=><button key={v} data-cat={v} aria-pressed={cat===v} className={cat===v?"cat-btn bg-secondary text-on-secondary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg whitespace-nowrap":"cat-btn bg-surface-container-low text-on-surface border border-outline-variant px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-surface-container whitespace-nowrap"} onClick={()=>setCat(v)}>{v}</button>)}
    </nav>

    
    <div id="menu-grid" className="grid grid-cols-3 gap-gutter-lg py-gutter-xl">{filtered.length?filtered.map((item,index)=><FoodCard index={index} key={item.id} item={item} qty={cart[item.id]||0} change={change}/>):"No matches. Try another chapter or filter."}</div>
  </main>

  
  <footer className="bg-secondary text-on-secondary py-section-sm border-t border-outline-variant mt-section-sm">
    <div className="max-w-7xl mx-auto px-page-margin-desktop flex items-center justify-between">
      <div>
        <span data-design-text-token="headline-md" className="font-headline text-headline-md text-on-secondary">Cafe Diaries</span>
        <span data-design-text-token="handwritten-md" className="font-handwritten text-handwritten-md text-accent ml-gutter-sm">Every Bite Has a Story.</span>
      </div>
      <p data-design-text-token="body-md" className="font-body text-body-md text-on-secondary opacity-80">*Demo prices in INR · <a href="https://wa.me/919953906393">WhatsApp +91 9953906393</a></p>
    </div>
  </footer>

  
</>)
}
export function Bag({dialog,order,change,checkout,outside}){

return (<>
<dialog ref={dialog} onClick={outside} id="bag" aria-label="Shopping bag"><aside data-component-id="drawer-left" data-component-type="drawer" data-component-variant="right" aria-label="Shopping Bag" className="h-full z-50 w-full max-w-lg bg-surface text-on-surface border-l border-outline-variant shadow-2xl flex flex-col justify-between">
    
    <header className="px-gutter-xl py-gutter-lg border-b border-outline-variant flex items-center justify-between">
      <div>
        <span data-design-text-token="handwritten-md" className="font-handwritten text-handwritten-md text-primary block">Your Order Diary</span>
        <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">Your Delicious Picks.</h1>
      </div>
      <div className="flex items-center gap-gutter-sm">
        
        <a href="#" data-close onClick={e=>{e.preventDefault();dialog.current.close()}} aria-label="Close bag" className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant text-on-surface hover:bg-surface-container">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">×</span>
        </a>
      </div>
    </header>

    
    <div id="bag-items-view" className="flex-1 overflow-y-auto px-gutter-xl py-gutter-lg flex flex-col gap-gutter-md" hidden={!order.rows.length}>{order.rows.map(x=><div key={x.id} className="line"><img alt="" src={x.img} /><div><strong>{x.name}</strong><br />₹{x.price} × {x.qty} · ₹{x.price*x.qty}<div>{[-1,1,0].map((n,i)=><button key={n} data-qty={x.id+":"+n} aria-label={["Decrease","Increase","Remove"][i]+" "+x.name} onClick={()=>change(x.id,n)}>{["−","+","Remove"][i]}</button>)}</div></div></div>)}</div>

    
    <div id="bag-empty-view" hidden={!!order.rows.length} className="flex-1 px-gutter-xl py-section-lg flex flex-col items-center justify-center text-center gap-gutter-md">
      <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-primary">
        <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">⚿</span>
      </div>
      <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">Your diary page is still blank.</h2>
      <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant max-w-xs">
        Add freshly brewed coffee, creamy pasta, or warm crepes from our menu to start your order.
      </p>
      <a href="menu.html" className="bg-primary text-on-primary px-gutter-xl py-gutter-sm rounded-sm font-label text-label-lg uppercase tracking-wider">
        Explore Our Menu
      </a>
    </div>

    
    <footer id="bag-footer" hidden={!order.rows.length} className="px-gutter-xl py-gutter-lg bg-surface-container-low border-t border-outline-variant flex flex-col gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs">
        <div className="flex justify-between">
          <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant">Demo subtotal</span>
          <span id="bag-subtotal" data-design-text-token="body-md" className="font-body text-body-md text-on-surface tabular-nums">₹{order.subtotal}</span>
        </div>
        <div className="flex justify-between">
          <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant">Delivery</span>
          <span id="bag-delivery" data-design-text-token="body-md" className="font-body text-body-md text-on-surface tabular-nums">₹{order.delivery}</span>
        </div>
        <div className="flex justify-between">
          <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant">Tax ({settings.taxPercent}%)</span>
          <span id="bag-tax" data-design-text-token="body-md" className="font-body text-body-md text-on-surface tabular-nums">₹{order.tax}</span>
        </div>
        <div className="flex justify-between pt-gutter-sm border-t border-outline-variant">
          <span data-design-text-token="title-md" className="font-body text-title-md text-on-surface">Total Amount</span>
          <span id="bag-total" data-design-text-token="title-md" className="font-body text-title-md text-primary tabular-nums">₹{order.total}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-gutter-sm">
        <a href="menu.html" className="inline-flex items-center justify-center border border-secondary text-secondary py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary hover:text-on-secondary transition-colors">
          Continue Exploring
        </a>
        <a href="#" id="proceed" onClick={checkout} className="inline-flex items-center justify-center bg-primary text-on-primary py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors">
          Proceed to Checkout
        </a>
      </div>
    </footer>
  </aside></dialog>
</>)
}
export function Checkout({dialog,order,back,pickup,select,submit,errors,clear,status,outside}){

return (<>
<dialog ref={dialog} onClick={outside} id="pay" aria-labelledby="checkout-title"><section data-component-id="modal-standard" data-component-type="modal" data-component-variant="standard" aria-labelledby="checkout-title" className="relative z-50 w-full max-w-4xl bg-surface text-on-surface border border-outline-variant rounded-sm shadow-2xl overflow-hidden">
    <header className="px-gutter-xl py-gutter-lg border-b border-outline-variant flex items-center justify-between bg-surface-container-low">
      <div>
        <span data-design-text-token="handwritten-md" className="font-handwritten text-handwritten-md text-primary block">Guest WhatsApp Checkout</span>
        <h1 id="checkout-title" data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">One Last Chapter.</h1>
      </div>
      <a href="#" data-back onClick={back} aria-label="Back to shopping bag" className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant text-on-surface hover:bg-surface-container">
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">×</span>
      </a>
    </header>

    <form onSubmit={submit} onInput={clear} noValidate id="checkout-form" className="grid grid-cols-12">
      
      <div className="col-span-7 p-gutter-xl flex flex-col gap-gutter-md border-r border-outline-variant">
        
        <div>
          <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface block mb-gutter-xs">Order Type</span>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <button type="button" data-type="Home Delivery" aria-pressed={!pickup} onClick={()=>select(false)} className="order-type-btn bg-primary text-on-primary py-gutter-sm rounded-sm font-label text-label-lg">Home Delivery</button>
            <button type="button" data-type="Self Pickup" aria-pressed={pickup} onClick={()=>select(true)} className="order-type-btn bg-surface-container-low border border-outline-variant text-on-surface py-gutter-sm rounded-sm font-label text-label-lg">Self Pickup</button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Customer Full Name</span>
            <input aria-invalid={!!errors["c-name"]} id="c-name" type="text" required placeholder="e.g., Ananya Verma" className="bg-surface-container-lowest border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md" />{errors["c-name"]&&<small role="alert">{errors["c-name"]}</small>}
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Mobile Number</span>
            <input aria-invalid={!!errors["c-phone"]} id="c-phone" type="tel" required placeholder="+91 98XXXXXXXX" className="bg-surface-container-lowest border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md" />{errors["c-phone"]&&<small role="alert">{errors["c-phone"]}</small>}
          </label>
        </div>

        
        <div id="delivery-fields" hidden={pickup} className="flex flex-col gap-gutter-md">
          <div className="grid grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">House or Flat Number</span>
              <input aria-invalid={!!errors["c-house"]} id="c-house" type="text" placeholder="e.g., Flat 204, B-Block" className="bg-surface-container-lowest border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md" />{errors["c-house"]&&<small role="alert">{errors["c-house"]}</small>}
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Street Address</span>
              <input aria-invalid={!!errors["c-street"]} id="c-street" type="text" placeholder="e.g., Amar Colony Main Rd" className="bg-surface-container-lowest border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md" />{errors["c-street"]&&<small role="alert">{errors["c-street"]}</small>}
            </label>
          </div>
          <div className="grid grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Area or Locality</span>
              <input aria-invalid={!!errors["c-area"]} id="c-area" type="text" placeholder="e.g., Lajpat Nagar IV" className="bg-surface-container-lowest border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md" />{errors["c-area"]&&<small role="alert">{errors["c-area"]}</small>}
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Landmark (optional)</span>
              <input aria-invalid={!!errors["c-landmark"]} id="c-landmark" type="text" placeholder="e.g., Near Central Park" className="bg-surface-container-lowest border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md" />{errors["c-landmark"]&&<small role="alert">{errors["c-landmark"]}</small>}
            </label>
          </div>
          <div className="grid grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">City</span>
              <input aria-invalid={!!errors["c-city"]} id="c-city" type="text" defaultValue="New Delhi" className="bg-surface-container-lowest border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md" />{errors["c-city"]&&<small role="alert">{errors["c-city"]}</small>}
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">PIN Code</span>
              <input aria-invalid={!!errors["c-pin"]} id="c-pin" type="text" placeholder="110024" className="bg-surface-container-lowest border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md tabular-nums" />{errors["c-pin"]&&<small role="alert">{errors["c-pin"]}</small>}
            </label>
          </div>
        </div>

        <label className="flex flex-col gap-gutter-xs">
          <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface">Special Instructions</span>
          <textarea id="c-notes" rows="2" placeholder="Less spicy, extra napkins, ring bell..." className="bg-surface-container-lowest border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md"></textarea>
        </label>
      </div>

      
      <div className="col-span-5 p-gutter-xl bg-surface-container-low flex flex-col justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-md">
          <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface border-b border-outline-variant pb-gutter-xs">Selected Dishes</h2>
          <ul id="summary">{order.rows.map(x=><li key={x.id}>{x.qty} × {x.name} @ ₹{x.price} — ₹{x.qty*x.price}</li>)}</ul>

          <div className="border-t border-outline-variant pt-gutter-sm flex flex-col gap-gutter-xs">
            <div className="flex justify-between font-body text-body-md text-on-surface-variant"><span>Demo subtotal</span><span className="tabular-nums">₹{order.subtotal}</span></div>
            <div id="c-delivery-row" className="flex justify-between font-body text-body-md text-on-surface-variant"><span>Delivery Charges</span><span className="tabular-nums">₹{order.delivery}</span></div>
            <div className="flex justify-between font-body text-body-md text-on-surface-variant"><span>Taxes ({settings.taxPercent}%)</span><span className="tabular-nums">₹{order.tax}</span></div>
            <div className="flex justify-between pt-gutter-xs border-t border-outline-variant font-body text-title-md text-primary">
              <span>Total Amount</span>
              <span id="c-total" className="tabular-nums">₹{order.total}</span>
            </div>
          </div>

          <div className="bg-surface border border-outline-variant p-gutter-md rounded-xs">
            <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
              Cafe Diaries will confirm your order and share payment instructions directly through WhatsApp.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <button type="submit" className="w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors">
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">✉</span>
            <span data-design-text-token="label-lg">Place Order on WhatsApp</span>
          </button>
          <p data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant text-center">
            Privacy notice: Your contact and delivery details are shared directly with Cafe Diaries (+91 9953906393) solely for order fulfillment.
          </p>
        </div>
      </div>
    </form><p id="status" role="status">{status}</p>
  </section></dialog>
</>)
}

function FoodCard({item,qty,change,index}){
const card=useCardMotion(index)
return (<article ref={card} data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-surface-container-lowest border border-outline-variant p-gutter-md rounded-xs flex flex-col justify-between gap-gutter-md">
          <div>
            <img loading="lazy" src={item.img} alt={item.name} className="w-full h-48 object-cover mb-gutter-md"/>
            <div className="flex items-start justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className={`inline-flex items-center justify-center w-4 h-4 border ${item.diet === 'veg' ? 'border-veg' : 'border-non-veg'} rounded-xs shrink-0`}>
                  <span className={`w-2 h-2 rounded-full ${item.diet === 'veg' ? 'bg-veg' : 'bg-non-veg'}`}></span>
                </span>
                <h2 data-design-text-token="title-lg" className="font-title text-title-lg text-on-surface">{item.name}</h2>
              </div>
              <span data-design-text-token="label-lg" className="font-label text-label-lg text-on-surface tabular-nums">₹{item.price}*</span>
            </div>
            <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-variant mt-gutter-xs">{item.desc}</p>
          </div>
          <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
            <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-variant uppercase">{item.category}</span>
            {!item.available ? "Unavailable" : qty === 0
              ? <button type="button" onClick={()=>change(item.id,1)} className="bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg hover:bg-secondary transition-colors">Add to Bag</button>
              : <div className="inline-flex items-center border border-primary rounded-sm">
                   <button type="button" onClick={()=>change(item.id,-1)} className="px-gutter-sm py-1 text-primary font-label text-label-lg">−</button>
                   <span className="px-gutter-sm font-label text-label-lg text-on-surface tabular-nums">{qty}</span>
                   <button type="button" onClick={()=>change(item.id,1)} className="px-gutter-sm py-1 text-primary font-label text-label-lg">+</button>
                 </div>
            }
          </footer>
        </article>)
}
