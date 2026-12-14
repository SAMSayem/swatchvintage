"use client";
import { useMemo, useState } from "react";
import { Search, UserRound, Heart, ShoppingBag, Menu, X, ChevronDown, ArrowUpRight, ArrowRight, ShieldCheck, Truck, BatteryCharging, Clock3, Instagram, Facebook, Plus, Minus, Check } from "lucide-react";

const moods = [
  {name:"Classic", sub:"Timeless icons. Effortless style.", desc:"Clean lines, balanced colors and lasting appeal. Discover carefully selected pre-owned watches from over 43 years of Swatch history.", img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85", tag:"01"},
  {name:"Bold", sub:"Make a statement.", desc:"Strong personality, vibrant colors and confident shapes. For collectors who like their watches with unmistakable presence.", img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85", tag:"02"},
  {name:"Funky", sub:"Color outside the lines.", desc:"Playful designs and unexpected details from the most expressive eras of Swatch design.", img:"https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=85", tag:"03"},
  {name:"Sporty", sub:"Ready for every moment.", desc:"Energetic, active-inspired styles with bold straps and dynamic character.", img:"https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=900&q=85", tag:"04"}
];
const colors = [
  {name:"Red", hex:"#ef3034", copy:"Bold vintage Swatches with iconic red details."},
  {name:"Blue", hex:"#2468b4", copy:"Cool vintage classics in timeless blue tones."},
  {name:"Black", hex:"#171717", copy:"Clean vintage styles with bold black details."},
  {name:"White", hex:"#f1eee7", copy:"Minimal vintage Swatches with soft neutral appeal."},
  {name:"Green", hex:"#39956b", copy:"Playful vintage styles with fresh green details."},
  {name:"Pink", hex:"#e99bb6", copy:"Colorful classics with a softer side."},
  {name:"All colors", hex:"linear-gradient(135deg,#f33,#f5d52c,#36a5d7,#4b9a65)", copy:"Explore the full vintage Swatch color archive."}
];
const straps = [
  {name:"12mm Replacement Band for Swatch Lady – 9 colors", price:"$6.00", img:"https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=700&q=85"},
  {name:"17mm Black Leather Replacement Band for Vintage Swatch Chrono",price:"$21.00",img:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=85"},
  {name:"17mm Brown Leather Replacement Band for Vintage Swatch Chrono",price:"$21.00",img:"https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=700&q=85"},
  {name:"17mm Plastic Replacement Band for Swatch Gent",price:"$11.00",img:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=700&q=85"}
];
const years = Array.from({length:44},(_,i)=>String(2026-i));

export default function Home() {
  const [mobileOpen,setMobileOpen]=useState(false);
  const [cookie,setCookie]=useState(true);
  const [year,setYear]=useState("");
  const [query,setQuery]=useState("");
  const [favorites,setFavorites]=useState<string[]>([]);
  const [cart,setCart]=useState(0);
  const [faq,setFaq]=useState<number|null>(null);
  const [notice,setNotice]=useState("");
  const filteredMoods=useMemo(()=>moods.filter(m=>m.name.toLowerCase().includes(query.toLowerCase())),[query]);
  const toggleFav=(name:string)=>setFavorites(old=>old.includes(name)?old.filter(x=>x!==name):[...old,name]);
  const nav=<><a href="#collections">Pre-loved collection</a><a href="#colors">Shop by color</a><a href="#finder">Swatch finder</a><a href="#straps">Accessories</a><a href="#story">Our story</a><a href="#reviews">Reviews</a></>;
  const faqs=[
    ["Are your used Swatches authentic?","Yes. Every watch is carefully inspected by our team. We focus on genuine vintage Swatch watches and describe each piece honestly."],
    ["Do the watches come with a new battery?","Our used Swatches are tested and prepared before dispatch. Product listings include the relevant condition and battery details."],
    ["Can I find a watch by its release year?","Absolutely. Use the Swatch Finder to choose a production year and explore watches from that period."],
    ["Do you ship internationally?","Yes. Orders are packed with care and shipped worldwide with tracking."],
  ];
  return <main>
    <div className="topline"/>
    <header className="header">
      <a className="brand" href="#"><span className="brand-mark">S</span><span>SWATCH<span className="red">VINTAGE</span><small>TIME HAS A STORY · WEAR IT</small></span></a>
      <div className="search"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search collections..." aria-label="Search collections"/><button aria-label="Search"><Search size={18}/></button></div>
      <div className="head-actions"><button aria-label="Account"><UserRound/></button><button aria-label="Wishlist"><Heart/><sup>{favorites.length||""}</sup></button><button aria-label="Shopping bag"><ShoppingBag/><sup>{cart||""}</sup></button></div>
      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
    </header>
    <nav className="nav"><div className="shop-label">SHOP BY</div><a className="nav-pill active" href="#collections">New Swatch Watches <small>Discover vintage models</small></a><a className="nav-pill" href="#collections">Used Swatch watches <small>Pre-owned vintage models</small></a><div className="nav-links">{nav}</div></nav>
    {mobileOpen&&<div className="mobile-menu">{nav}</div>}
    <section className="hero">
      <img src="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=2000&q=90" alt="Vintage watch styling"/>
      <div className="hero-shade"/>
      <div className="hero-content"><span className="eyebrow light">THE VINTAGE SWATCH ARCHIVE</span><h1>USED SWATCH.<br/><em>TIMELESS</em> STORIES.</h1><p>Discover authentic pre-owned Swatch watches, carefully selected for their color, character and history.</p><a className="button red-button" href="#collections">EXPLORE THE COLLECTION <ArrowUpRight size={15}/></a></div>
      <div className="hero-stamp">100%<br/>GENUINE<br/><small>SWISS MADE</small></div>
    </section>
    <div className="ticker"><span>AUTHENTIC VINTAGE SWATCHES</span><i/> <span>CAREFULLY CURATED</span><i/> <span>REMARKABLE STORIES</span><i/> <span>TIMELESS DESIGN</span></div>
    <section className="intro section-wrap" id="collections"><span className="eyebrow">THE PRE-LOVED ARCHIVE</span><h2>Find your <em>Swatch mood.</em></h2><p className="section-lead">From timeless classics to loud collector pieces, explore vintage Swatches by the energy they bring to your wrist.</p>
      <div className="mood-grid">{filteredMoods.map((m)=><article className="mood-card" key={m.name}><div className="mood-image"><img src={m.img} alt={`${m.name} vintage watch collection`}/><span>{m.tag}</span><button onClick={()=>toggleFav(m.name)} aria-label={`Save ${m.name}`} className="heart">{favorites.includes(m.name)?<Heart fill="currentColor"/>:<Heart/>}</button></div><div className="mood-copy"><span className="eyebrow">{m.sub}</span><h3>{m.name}</h3><p>{m.desc}</p><a href="#finder">EXPLORE {m.name.toUpperCase()} <ArrowUpRight size={14}/></a></div></article>)}</div>
      {filteredMoods.length===0&&<p className="empty">No collections match “{query}”. Try another search.</p>}
    </section>
    <section className="color-section" id="colors"><div className="section-wrap color-inner"><div><span className="eyebrow">A WORLD OF COLOR</span><h2>Discover by <em>color.</em></h2><p className="section-lead">Find the shade that reflects your style and personality.</p></div><div className="color-grid">{colors.map(c=><a className="color-card" href="#finder" key={c.name}><span className="color-dot" style={{background:c.hex}}/><strong>{c.name}</strong><small>{c.copy}</small><ArrowUpRight size={16}/></a>)}</div></div></section>
    <section className="finder section-wrap" id="finder"><div className="finder-copy"><span className="eyebrow">THE SWATCH FINDER · 1983—2026</span><h2>A little piece<br/>of <em>history.</em></h2><p>Every Swatch tells a story. Choose a release year and discover the watches that defined that moment in time.</p><div className="year-select"><select value={year} onChange={e=>setYear(e.target.value)}><option value="">Choose a production year</option>{years.map(y=><option key={y}>{y}</option>)}</select><ChevronDown size={18}/></div>{year&&<div className="year-result"><Check size={16}/> Showing our curated archive for {year}. <a href="#straps">Explore below</a></div>}</div><div className="year-art"><div className="year-circle">43<span>YEARS OF<br/>SWATCH HISTORY</span></div><div className="year-big">1983<br/><span>—</span><br/>2026</div><div className="year-caption">TIME IS WHAT YOU MAKE OF IT.</div></div></section>
    <section className="strap-section" id="straps"><div className="section-wrap"><div className="section-heading"><div><span className="eyebrow">KEEP YOUR CLASSIC ALIVE</span><h2>Complete your <em>Swatch.</em></h2><p className="section-lead">Replacement bands and essentials for the watches you love.</p></div><a className="text-link" href="#footer">VIEW ALL ACCESSORIES <ArrowUpRight size={15}/></a></div><div className="product-grid">{straps.map((p,i)=><article className="product-card" key={p.name}><div className="product-image"><img src={p.img} alt={p.name}/><button className="heart" onClick={()=>toggleFav(p.name)} aria-label="Add to wishlist">{favorites.includes(p.name)?<Heart fill="currentColor"/>:<Heart/>}</button></div><div className="product-info"><small>SWATCH ACCESSORIES</small><h3>{p.name}</h3><strong>{p.price} USD</strong><button className="add-button" onClick={()=>{setCart(c=>c+1);setNotice("Added to your bag")}}>ADD TO BAG <ArrowUpRight size={14}/></button></div></article>)}</div></div></section>
    <section className="story section-wrap" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1100&q=85" alt="Classic watch close-up"/><span>EST. 1983 · SWISS DESIGN</span></div><div className="story-copy"><span className="eyebrow">RARE FINDS. REAL STORIES.</span><h2>More than a watch.<br/><em>A small piece of design history.</em></h2><p>We believe a vintage Swatch is more than a way to tell time. It is a reminder of the color, culture and creativity of its era. Our collection brings together original designs, carefully selected for curious collectors and new enthusiasts alike.</p><a href="#reviews" className="button dark-button">WHY SWATCHVINTAGE <ArrowUpRight size={15}/></a></div></section>
    <section className="trust"><div className="section-wrap trust-grid"><div><ShieldCheck/><h3>Authenticity first</h3><p>Every piece is carefully sourced and inspected with its condition clearly described.</p></div><div><BatteryCharging/><h3>Ready to enjoy</h3><p>Watches are tested and prepared before they make their way to you.</p></div><div><Truck/><h3>Worldwide care</h3><p>Securely packed and shipped to collectors across the globe.</p></div><div><Clock3/><h3>Here to help</h3><p>Friendly support for every step of your collecting journey.</p></div></div></section>
    <section className="reviews section-wrap" id="reviews"><span className="eyebrow">KIND WORDS FROM COLLECTORS</span><h2>Loved by <em>vintage lovers.</em></h2><div className="review-grid">{[["“The watch is gorgeous. I will order again from this seller 100 percent.”","AMY · VINTAGE COLLECTOR"],["“Carefully packed, exactly as described, and of high quality.”","ADAM · VINTAGE COLLECTOR"],["“Everything was as described and shipping was very fast.”","RAENELL · ETSY BUYER"]].map(r=><article className="review" key={r[1]}><div className="stars">★★★★★</div><p>{r[0]}</p><small>{r[1]}</small></article>)}</div></section>
    <section className="faq section-wrap"><div><span className="eyebrow">GOOD TO KNOW</span><h2>Frequently asked <em>questions.</em></h2></div><div className="faq-list">{faqs.map((f,i)=><div className="faq-item" key={f[0]}><button onClick={()=>setFaq(faq===i?null:i)}>{f[0]}{faq===i?<Minus size={18}/>:<Plus size={18}/>}</button>{faq===i&&<p>{f[1]}</p>}</div>)}</div></section>
    <section className="newsletter"><div><span className="eyebrow light">THE GOOD STUFF, NOW AND THEN</span><h2>A little more <em>time in your inbox.</em></h2><p>Get first looks at new arrivals, rare finds and stories from the Swatch archive.</p></div><form onSubmit={e=>{e.preventDefault();setNotice("Thanks for subscribing!")}}><input type="email" required placeholder="Your email address"/><button className="button red-button">SUBSCRIBE <ArrowRight size={15}/></button></form></section>
    <footer id="footer"><div className="footer-top"><a className="brand footer-brand" href="#"><span className="brand-mark">S</span><span>SWATCH<span className="red">VINTAGE</span><small>TIME HAS A STORY · WEAR IT</small></span></a><p>Original watches. Remarkable stories.<br/><em>Always unmistakably Swatch.</em></p></div><div className="footer-columns"><div><h4>ABOUT SWATCHVINTAGE</h4><p>We specialize in sourcing and selling rare Swatch watches. Our curated inventory includes over 1,500 unique models, spanning decades of iconic Swiss craftsmanship.</p><div className="social"><a href="#"><Facebook/></a><a href="#"><Instagram/></a></div></div><div><h4>INFORMATION</h4><a href="#">Privacy Policy</a><a href="#">Shipping Policy</a><a href="#">Refund Policy</a><a href="#">Terms of Service</a><a href="#">Contact Information</a><a href="#">Order Support Center</a></div><div><h4>COMPANY INFORMATION</h4><p>Cayman Kai S.L.<br/>Calle Victoria 6<br/>11170 Medina Sidonia, Spain<br/>E-mail: contact@swatchvintage.nl</p></div></div><div className="footer-bottom"><small>© SwatchVintageNL 2026 | Independent recreation for assessment</small><span>VISA　●　Mastercard　●　PayPal　●　Apple Pay</span></div></footer>
    {cookie&&<div className="cookie-backdrop"><div className="cookie"><button className="cookie-x" onClick={()=>setCookie(false)} aria-label="Close cookie notice"><X size={17}/></button><h3>Cookie consent</h3><p>We use cookies and similar technologies to improve your experience, personalize content and understand how the site is used. You can accept or decline optional cookies.</p><a href="#">Privacy Policy</a><div className="cookie-actions"><button onClick={()=>setCookie(false)}>Manage preferences</button><button className="cookie-primary" onClick={()=>setCookie(false)}>Accept</button><button onClick={()=>setCookie(false)}>Decline</button></div></div></div>}
    {notice&&<button className="toast" onClick={()=>setNotice("")}>{notice}　×</button>}
    <button className="chat" onClick={()=>setNotice("Thanks for reaching out! Email contact@swatchvintage.nl")}>CHAT</button>
  </main>;
}
