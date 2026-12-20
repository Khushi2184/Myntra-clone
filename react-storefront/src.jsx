import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Search, UserRound, Heart, ShoppingBag, SlidersHorizontal, ChevronDown, ArrowRight, X, Menu, Star, Plus, Minus, ShoppingBasket, Check } from 'lucide-react'
import './style.css'

const products = [
  {id:1, image:35, brand:'MANGO', name:'Burgundy Midi Dress', group:'Women', type:'Dresses', price:1899, mrp:3299, rating:4.6, reviews:284},
  {id:2, image:30, brand:'Levi’s', name:'Relaxed Fit Blue Jeans', group:'Women', type:'Denim', price:2199, mrp:3999, rating:4.5, reviews:416},
  {id:3, image:26, brand:'HRX', name:'Graphic Print Cotton T-shirt', group:'Men', type:'T-shirts', price:799, mrp:1499, rating:4.4, reviews:192},
  {id:4, image:14, brand:'Accessorize', name:'Structured Red Handbag', group:'Accessories', type:'Bags', price:1599, mrp:2999, rating:4.7, reviews:138},
  {id:5, image:31, brand:'Roadster', name:'Rust Classic Bomber Jacket', group:'Men', type:'Jackets', price:2499, mrp:4999, rating:4.6, reviews:327},
  {id:6, image:20, brand:'FOREVER 21', name:'Mustard Co-ord Set', group:'Women', type:'Co-ords', price:1799, mrp:2999, rating:4.5, reviews:206},
  {id:7, image:29, brand:'PETER ENGLAND', name:'Denim Casual Shirt', group:'Men', type:'Shirts', price:1299, mrp:2499, rating:4.3, reviews:98},
  {id:8, image:13, brand:'DressBerry', name:'Printed High Heel Sandals', group:'Footwear', type:'Heels', price:999, mrp:2199, rating:4.5, reviews:115},
  {id:9, image:7, brand:'ONLY', name:'Textured Knit Pullover', group:'Women', type:'Knitwear', price:1399, mrp:2799, rating:4.4, reviews:167},
  {id:10, image:4, brand:'Nike', name:'Red Running Shoes', group:'Footwear', type:'Sneakers', price:3999, mrp:6999, rating:4.8, reviews:382},
  {id:11, image:32, brand:'Fastrack', name:'Minimal Dial Watch', group:'Accessories', type:'Watches', price:1199, mrp:1999, rating:4.6, reviews:221},
  {id:12, image:12, brand:'HIGHLANDER', name:'Black Leather-look Jacket', group:'Men', type:'Jackets', price:2799, mrp:5499, rating:4.4, reviews:153},
  {id:13, image:40, brand:'SKINN', name:'Signature Eau de Parfum', group:'Beauty', type:'Fragrance', price:1499, mrp:2499, rating:4.7, reviews:124},
  {id:14, image:41, brand:'MAYBELLINE', name:'Everyday Makeup Collection', group:'Beauty', type:'Makeup', price:899, mrp:1499, rating:4.5, reviews:89},
  {id:15, image:42, brand:'H&M Kids', name:'Soft Cotton Baby Essentials', group:'Kids', type:'Essentials', price:699, mrp:1199, rating:4.6, reviews:73},
  {id:16, image:44, brand:'HOME CENTRE', name:'Contemporary Living Room Decor', group:'Home', type:'Decor', price:1999, mrp:3499, rating:4.5, reviews:61},
  {id:17, image:27, brand:'MANGO', name:'Blue Draped Maxi Dress', group:'Women', type:'Dresses', price:2299, mrp:3999, rating:4.7, reviews:173},
  {id:18, image:28, brand:'Roadster', name:'Printed Relaxed T-shirt', group:'Men', type:'T-shirts', price:699, mrp:1299, rating:4.3, reviews:112}
]
const edits = [
  {title:'The Style', italic:'Edit', label:'THE WINTER COLLECTION', subtitle:'Elevated looks for every occasion.', image:35, group:'Women', alt:'Model in a burgundy dress'},
  {title:'Menswear', italic:'Edit', label:'EVERYDAY ESSENTIALS', subtitle:'Fresh layers and relaxed classics.', image:5, group:'Men', alt:'Model in a brown jacket'},
  {title:'Finishing', italic:'Touches', label:'THE ACCESSORIES EDIT', subtitle:'Complete your look with standout details.', image:14, group:'Accessories', alt:'Structured red handbag'}
]
const nav = ['Men','Women','Kids','Home','Beauty']
const groups = ['All','Women','Men','Footwear','Accessories','Kids','Home','Beauty']
const money = n => '₹' + n.toLocaleString('en-IN')
const discount = p => Math.round((1-p.price/p.mrp)*100)
const image = p => '/images/fashion-' + p.image + '.jpg'
function Logo() {
  return <svg className="logo" viewBox="0 0 54 42" aria-label="Myntra" role="img">
    <path fill="#ff3f6c" d="M2 34 12 5c1-3 4-3 6 0l11 21-6 11-9-19-6 17c-1 3-7 3-6-1Z"/>
    <path fill="#ff905a" d="m12 5 6 0 11 21-6 11-9-19Z"/>
    <path fill="#f62768" d="m23 37 6-11L39 5c2-4 6-3 7 1l6 28c1 5-6 6-8 2l-5-19-10 19c-2 3-5 3-6 1Z"/>
    <path fill="#ffbd42" d="m29 26 10-21c2-4 6-3 7 1l2 9-9 2-10 19-6 1Z"/>
  </svg>
}
function useStored(key) {
  const [value,setValue] = useState(() => {try {return JSON.parse(localStorage.getItem(key)) || []} catch {return []}})
  useEffect(() => {localStorage.setItem(key,JSON.stringify(value))},[key,value])
  return [value,setValue]
}
function App() {
  const [slide,setSlide] = useState(0)
  const edit = edits[slide]
  const [group,setGroup] = useState('All')
  const [query,setQuery] = useState('')
  const [sort,setSort] = useState('featured')
  const [wish,setWish] = useStored('style-wish')
  const [bag,setBag] = useStored('style-bag')
  const [panel,setPanel] = useState('')
  const [selected,setSelected] = useState(null)
  const [size,setSize] = useState('')
  const [minRating,setMinRating] = useState(0)
  const [maxPrice,setMaxPrice] = useState(10000)
  const [notice,setNotice] = useState('')
  const [email,setEmail] = useState('')
  const [signedIn,setSignedIn] = useStored('style-profile')
  const [menu,setMenu] = useState(false)
  const gridRef = React.useRef(null)
  const tell = msg => setNotice(msg)
  useEffect(() => {if(!notice) return; const t=setTimeout(()=>setNotice(''),2600); return ()=>clearTimeout(t)},[notice])
  useEffect(() => {
    if (!panel) return
    const close = e => {if(e.key==='Escape') setPanel('')}
    window.addEventListener('keydown',close)
    document.body.style.overflow='hidden'
    return ()=>{window.removeEventListener('keydown',close);document.body.style.overflow=''}
  },[panel])
  const filtered = useMemo(() => {
    let list=products.filter(p=>(group==='All'||p.group===group) && (p.brand+' '+p.name+' '+p.group+' '+p.type).toLowerCase().includes(query.trim().toLowerCase()) && p.rating>=minRating && p.price<=maxPrice)
    if(sort==='low') list.sort((a,b)=>a.price-b.price)
    if(sort==='high') list.sort((a,b)=>b.price-a.price)
    if(sort==='rating') list.sort((a,b)=>b.rating-a.rating)
    if(sort==='discount') list.sort((a,b)=>discount(b)-discount(a))
    return list
  },[group,query,sort,minRating,maxPrice])
  const choose = (g,scroll=true) => {setGroup(g);setMenu(false);setQuery('');if(scroll) gridRef.current?.scrollIntoView({behavior:'smooth',block:'start'})}
  const toggleWish = id => {setWish(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])}
  const openProduct = p => {setSelected(p);setSize('');setPanel('product')}
  const addBag = () => {
    if(!size) {tell('Please select a size');return}
    setBag(old=>[...old,{id:selected.id,size}]);setPanel('bag');tell('Added to your bag')
  }
  const bagCount = bag.length
  const resetFilters = () => {setMinRating(0);setMaxPrice(10000)}
  const card = p => <article className="product-card" key={p.id}>
    <div className="product-image">
      <button className="image-open" onClick={()=>openProduct(p)} aria-label={'View '+p.name}><img src={image(p)} alt={p.name} loading={p.id>5?'lazy':'eager'}/></button>
      <button className={'heart-btn '+(wish.includes(p.id)?'liked':'')} onClick={()=>toggleWish(p.id)} aria-label={wish.includes(p.id)?'Remove from wishlist':'Add to wishlist'}><Heart size={19} fill={wish.includes(p.id)?'currentColor':'none'}/></button>
      <span className="rating"><Star size={12} fill="currentColor"/> {p.rating} <span>|</span> {p.reviews}</span>
    </div>
    <button className="product-info" onClick={()=>openProduct(p)}>
      <strong>{p.brand}</strong><span className="product-name">{p.name}</span>
      <span className="price"><b>{money(p.price)}</b><del>{money(p.mrp)}</del><em>{discount(p)}% off</em></span>
    </button>
  </article>
  const panelTitle = {wish:'My wishlist',bag:'Shopping bag',filters:'Filters',product:'Product details',profile:'Profile'}[panel]
  const panelItems = panel==='wish'?wish.map(id=>products.find(p=>p.id===id)).filter(Boolean):[]
  return <>
    <div className="announcement"><span className="spark">✦</span> THE STYLE EDIT <span className="announce-divider">|</span> Fresh fashion finds, every day <span className="spark">✦</span></div>
    <header className="header">
      <div className="header-inner flex items-center">
        <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation"><Menu size={23}/></button>
        <button className="logo-button" onClick={()=>{choose('All',false);window.scrollTo({top:0,behavior:'smooth'})}} aria-label="Myntra home"><Logo/></button>
        <nav className={menu?'nav expanded':'nav'}>
          {nav.map(n=><button key={n} className={group===n?'active':''} onClick={()=>choose(n)}>{n}</button>)}
          <button className="studio" onClick={()=>{setMenu(false);window.scrollTo({top:0,behavior:'smooth'});setSlide(0)}}>Studio<sup>NEW</sup></button>
        </nav>
        <div className="search-box"><Search size={19}/><input value={query} onChange={e=>{setQuery(e.target.value);setGroup('All')}} onKeyDown={e=>{if(e.key==='Enter') gridRef.current?.scrollIntoView({behavior:'smooth'})}} placeholder="Search for brands, products..." aria-label="Search products"/>{query && <button onClick={()=>setQuery('')} aria-label="Clear search"><X size={16}/></button>}</div>
        <div className="header-actions flex items-center">
          <button aria-label="Profile" onClick={()=>setPanel('profile')}><UserRound size={21}/><span>Profile</span></button>
          <button aria-label="Wishlist" onClick={()=>setPanel('wish')}><span className="action-icon"><Heart size={21}/>{wish.length>0&&<i>{wish.length}</i>}</span><span>Wishlist</span></button>
          <button aria-label="Shopping bag" onClick={()=>setPanel('bag')}><span className="action-icon"><ShoppingBag size={21}/>{bagCount>0&&<i>{bagCount}</i>}</span><span>Bag</span></button>
        </div>
      </div>
    </header>
    <main>
      <section className="hero">
        <div className="hero-photo"><img src={'/images/fashion-'+edit.image+'.jpg'} alt={edit.alt}/></div>
        <div className="hero-content">
          <div className="eyebrow"><span className="line"/> {edit.label}</div>
          <h1>{edit.title} <i>{edit.italic}</i></h1>
          <p>{edit.subtitle}</p>
          <button className="hero-button" onClick={()=>choose(edit.group)}>Shop the edit <ArrowRight size={18}/></button>
        </div>
        <span className="hero-index">{String(slide+1).padStart(2,'0')} <span>/</span> 03</span>
        <div className="hero-dots" aria-label="Collection slides">{edits.map((e,i)=><button key={e.group} className={slide===i?'current':''} onClick={()=>setSlide(i)} aria-label={'Show '+e.group+' edit'} aria-pressed={slide===i}/>)}</div>
      </section>
      <section className="catalog" ref={gridRef}>
        <div className="section-heading flex justify-between">
          <div><div className="eyebrow section-kicker"><span className="line"/> CURATED FOR YOU</div><h2>{query?'Search results':group==='All'?'Trending right now':group+' collection'}</h2></div>
          <button className="filter-button" onClick={()=>setPanel('filters')}><SlidersHorizontal size={17}/> Filters{(minRating>0||maxPrice<10000)&&<b>•</b>}</button>
        </div>
        <div className="catalog-toolbar">
          <div className="chips">{groups.map(g=><button key={g} className={group===g?'selected':''} onClick={()=>choose(g,false)}>{g}</button>)}</div>
          <label className="sort">Sort <select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Recommended</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="rating">Top Rated</option><option value="discount">Best Discount</option></select><ChevronDown size={15}/></label>
        </div>
        <div className="result-count">{filtered.length} styles</div>
        {filtered.length ? <div className="product-grid grid">{filtered.map(card)}</div> : <div className="empty"><Search size={30}/><h3>No styles found</h3><p>Try a different search or clear your filters.</p><button onClick={()=>{setQuery('');setGroup('All');resetFilters()}}>Clear all</button></div>}
      </section>
    </main>
    <footer><Logo/><span>© 2026 The Style Edit · Fashion storefront demo</span></footer>
    {panel && <div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setPanel('')}}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={panelTitle}>
        <div className="drawer-heading"><h2>{panelTitle}</h2><button onClick={()=>setPanel('')} aria-label="Close"><X size={22}/></button></div>
        {panel==='filters' && <div className="drawer-body">
          <h3>Price range</h3><p>Up to {money(maxPrice)}</p><input className="range" type="range" min="500" max="10000" step="100" value={maxPrice} onChange={e=>setMaxPrice(+e.target.value)}/>
          <h3>Customer rating</h3>{[0,4,4.5,4.7].map(r=><label className="radio-row" key={r}><input type="radio" name="rating" checked={minRating===r} onChange={()=>setMinRating(r)}/>{r===0?'All ratings':r+' stars & above'}</label>)}
          <div className="drawer-actions"><button className="secondary" onClick={resetFilters}>Reset</button><button className="primary" onClick={()=>setPanel('')}>Show {filtered.length} styles</button></div>
        </div>}
        {panel==='product' && selected && <div className="drawer-body">
          <img className="detail-image" src={image(selected)} alt={selected.name}/><h3>{selected.brand}</h3><p>{selected.name}</p>
          <div className="price"><b>{money(selected.price)}</b><del>{money(selected.mrp)}</del><em>{discount(selected)}% off</em></div>
          <h3>Select size</h3><div className="sizes">{(selected.group==='Footwear'?['UK 5','UK 6','UK 7','UK 8','UK 9']:['Accessories','Beauty','Home','Kids'].includes(selected.group)?['One size']:['XS','S','M','L','XL']).map(s=><button className={size===s?'chosen':''} key={s} onClick={()=>setSize(s)}>{s}</button>)}</div>
          <div className="drawer-actions"><button className="primary" onClick={addBag}><ShoppingBag size={17}/> Add to bag</button><button className="secondary" onClick={()=>toggleWish(selected.id)}><Heart size={17} fill={wish.includes(selected.id)?'currentColor':'none'}/></button></div>
        </div>}
        {panel==='wish' && <div className="drawer-body">{panelItems.length?panelItems.map(p=><div className="mini-item" key={p.id}><img src={image(p)} alt=""/><div><b>{p.brand}</b><p>{p.name}</p><button onClick={()=>openProduct(p)}>View product</button></div><button onClick={()=>toggleWish(p.id)} aria-label="Remove"><X size={17}/></button></div>):<div className="empty"><Heart size={32}/><h3>Your wishlist is empty</h3><p>Save styles using the heart on any product.</p><button onClick={()=>setPanel('')}>Explore styles</button></div>}</div>}
        {panel==='bag' && <div className="drawer-body">{bag.length ? <>
          {bag.map((item,i)=>{const p=products.find(x=>x.id===item.id);return <div className="mini-item" key={i}><img src={image(p)} alt=""/><div><b>{p.brand}</b><p>{p.name}</p><p>Size {item.size} · {money(p.price)}</p></div><button onClick={()=>setBag(old=>old.filter((_,j)=>j!==i))} aria-label="Remove"><X size={17}/></button></div>})}
          <div className="total">Total <b>{money(bag.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price,0))}</b></div>
          <button className="primary full" onClick={()=>{setPanel('');tell('Demo checkout — no payment is collected')}}>Checkout</button>
        </>:<div className="empty"><ShoppingBasket size={34}/><h3>Your bag is empty</h3><p>Explore the collection and add a style.</p><button onClick={()=>setPanel('')}>Explore styles</button></div>}</div>}
        {panel==='profile' && <div className="drawer-body">{signedIn.length ? <><h3>Welcome back</h3><p>{signedIn[0]}</p><button className="secondary" onClick={()=>{setSignedIn([]);setPanel('')}}>Sign out</button></> : <form onSubmit={e=>{e.preventDefault();setSignedIn([email]);setPanel('');tell('Demo profile saved')}}><h3>Demo profile</h3><p>Enter an email to save a profile on this device.</p><input className="email" type="email" required placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)}/><button className="primary full">Continue</button></form>}</div>}
      </aside>
    </div>}
    {notice && <div className="toast"><Check size={16}/> {notice}</div>}
  </>
}
createRoot(document.getElementById('root')).render(<App/>)
