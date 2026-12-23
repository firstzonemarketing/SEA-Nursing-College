import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight, HeartPulse, MapPin, Phone, Mail, ChevronDown } from 'lucide-react'
import { address, email, phone, secondEmail, secondPhone, media } from '../data/site'

const navigation=[
  {label:'Home',to:'/'},
  {label:'About Us',to:'/about',children:[{label:'About Institution',to:'/about'},{label:'Vision & Mission',to:'/vision-mission'},{label:'Board of Trustees',to:'/trustees'},{label:"Principal's Message",to:'/principal'},{label:'Faculties',to:'/faculty'}]},
  {label:'Courses',to:'/academics',children:[{label:'All Courses',to:'/academics'},{label:'Diploma in Nursing (GNM)',to:'/academics/gnm'},{label:'UG Program',to:'/academics',children:[{label:'B.Sc Nursing',to:'/academics/bsc-nursing'},{label:'Post Basic B.Sc Nursing',to:'/academics/post-basic-nursing'}]},{label:'PG Program',to:'/academics',children:[{label:'M.Sc Nursing',to:'/academics/msc-nursing'}]}]},
  {label:'Admissions',to:'/admissions',children:[{label:'Admission Procedure',to:'/admissions'},{label:'Apply Online',to:'/admissions/apply'},{label:'Foreign National',to:'/admissions/foreign-national'}]},
  {label:'Facilities',to:'/facilities',children:[{label:'All Facilities',to:'/facilities'},{label:'Laboratory Facilities',to:'/facilities',children:[{label:'AV Aids',to:'/facilities/labs/av-aids'},{label:'Fundamental of Nursing Lab',to:'/facilities/labs/fundamental-nursing'},{label:'Anatomy Lab',to:'/facilities/labs/anatomy'},{label:'Nutrition & Bio-Chemistry Lab',to:'/facilities/labs/nutrition-biochemistry'},{label:'Community Lab',to:'/facilities/labs/community'},{label:'Pediatric Lab',to:'/facilities/labs/pediatric'},{label:'OBG Lab',to:'/facilities/labs/obg'},{label:'Computer Lab',to:'/facilities/labs/computer'}]},{label:'Clinical Facilities',to:'/clinical-facilities'},{label:'Library',to:'/facilities/library'},{label:'Auditorium',to:'/facilities/auditorium'},{label:'Hostel (Boys & Girls)',to:'/facilities/hostel'},{label:'Lecture Halls',to:'/facilities/labs/lecture-halls'}]},
  {label:'Gallery',to:'/gallery'},
  {label:'Life@SEA',to:'/testimonials',children:[{label:'Student Testimonials',to:'/testimonials'},{label:'Alumni Talks',to:'/alumni'},{label:'Results',to:'/results'}]},
  {label:'SNA / NSS',to:'/sna-nss'},
  {label:'Placements',to:'/placements'},
  {label:'News & Events',to:'/news'},
  {label:'NIRF',to:'/nirf',children:[{label:'NIRF 2024',to:'/nirf#2024'},{label:'NIRF 2023',to:'/nirf#2023'},{label:'NIRF 2022',to:'/nirf#2022'}]},
  {label:'More',to:'/documents',children:[{label:'Documents & Downloads',to:'/documents'},{label:'FAQ',to:'/faq'},{label:'Help Desk',to:'/help-desk'},{label:'Support',to:'/support'}]},
  {label:'Contact',to:'/contact'},
  {label:'Feedback',to:'/feedback'}
]
const mobileNav = '(max-width: 900px)'

function NavigationNode({item, close, active, setActive, id, parent = ''}) {
  const expanded = active === id || active.startsWith(id + '-')
  const desktopMouse = event => event.pointerType === 'mouse' && !window.matchMedia(mobileNav).matches
  return (
    <div className={`nav-node ${item.children ? 'has-children' : ''} ${parent ? 'nav-child' : ''}`}
      onPointerLeave={event => {
        if (desktopMouse(event) && expanded) setActive(current => current.startsWith(id) ? parent : current)
      }}>
      <div className="nav-node-head">
        <NavLink end={item.to === '/'} to={item.to} onClick={close}
          onPointerEnter={event => {
            if (desktopMouse(event)) setActive(item.children ? id : parent)
          }}>{item.label}</NavLink>
        {item.children && <button type="button" aria-label={`${expanded ? 'Collapse' : 'Expand'} ${item.label} menu`}
          aria-expanded={expanded} onClick={() => setActive(expanded ? parent : id)}>
          <ChevronDown size={13}/>
        </button>}
      </div>
      {item.children && <div className={`nav-dropdown ${expanded ? 'dropdown-open' : ''}`}>
        {item.children.map((child,index) => <NavigationNode key={child.label} item={child} close={close}
          active={active} setActive={setActive} id={`${id}-${index}`} parent={id}/>)}
      </div>}
    </div>
  )
}

export function Navbar() {
  const [open,setOpen] = useState(false)
  const [active,setActive] = useState('')
  const nav = useRef(null)
  const location = useLocation()
  function close() {
    setOpen(false)
    setActive('')
  }
  useEffect(close, [location.pathname])
  useEffect(() => {
    const mobile = window.matchMedia(mobileNav)
    const outside = event => {
      if (!nav.current?.contains(event.target)) close()
    }
    mobile.addEventListener('change', close)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      mobile.removeEventListener('change', close)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [])
  return <header className="nav-shell">
    <nav ref={nav} className="nav wrap" aria-label="Main navigation"
      onKeyDown={event => { if (event.key === 'Escape') close() }}>
      <Link to="/" className="brand brand-image" onClick={close} aria-label="SEA College of Nursing home">
        <img src={media('images/logo-wide.png')} alt="SEA College of Nursing"/>
      </Link>
      <div id="primary-navigation" className={`nav-links ${open ? 'is-open' : ''}`}>
        {navigation.map((item,index) => <NavigationNode key={item.label} item={item} close={close}
          active={active} setActive={setActive} id={String(index)}/>)}
        <Link className="button button-teal nav-apply" to="/admissions/apply" onClick={close}>
          Apply now <ArrowUpRight size={16}/>
        </Link>
      </div>
      <button className="menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open} aria-controls="primary-navigation" onClick={() => open ? close() : setOpen(true)}>
        {open ? <X/> : <Menu/>}
      </button>
    </nav>
  </header>
}
export function Footer(){return <footer className="footer"><div className="wrap footer-grid"><div><Link to="/" className="brand brand-image footer-brand" aria-label="SEA College of Nursing home"><img src={media('images/logo-wide.png')} alt="SEA College of Nursing"/></Link><p>Education that brings knowledge, skill and compassion together in the service of others.</p><form className="footer-search" action="#/search"><label htmlFor="site-search">Search this preview</label><div><input id="site-search" name="q" type="search" placeholder="Courses, facilities…"/><button aria-label="Search"><ArrowUpRight size={16}/></button></div></form></div><div><h4>Explore</h4><Link to="/">Home</Link><Link to="/about">About Institution</Link><Link to="/vision-mission">Vision & Mission</Link><Link to="/trustees">Board of Trustees</Link><Link to="/principal">Principal’s Message</Link><Link to="/faculty">Faculties</Link><Link to="/academics">Courses</Link><Link to="/gallery">Gallery</Link><Link to="/news">News & Events</Link><Link to="/contact">Contact Us</Link></div><div><h4>Student resources</h4><Link to="/admissions">Admission Procedure</Link><Link to="/admissions/apply">Apply Online</Link><Link to="/admissions/foreign-national">Foreign National</Link><Link to="/testimonials">Student Testimonials</Link><Link to="/alumni">Alumni Talks</Link><Link to="/results">Results</Link><Link to="/sna-nss">SNA / NSS</Link><Link to="/placements">Placements</Link><Link to="/nirf">NIRF & disclosures</Link><Link to="/documents">Documents & downloads</Link><Link to="/feedback">Student feedback</Link><Link to="/faq">FAQ</Link><Link to="/help-desk">Help desk</Link><Link to="/support">Support</Link></div><div><h4>Get in touch</h4><a href={`tel:${phone}`}><Phone size={15}/> +91 73539 45999</a><a href={`tel:${secondPhone}`}><Phone size={15}/> +91 99869 23185</a><a href={`mailto:${email}`}><Mail size={15}/> {email}</a><a href={`mailto:${secondEmail}`}><Mail size={15}/> {secondEmail}</a><p><MapPin size={15}/> {address}</p><a href={`https://wa.me/${phone.replace('+','')}?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20SEA%20College%20of%20Nursing.`} target="_blank" rel="noreferrer"><HeartPulse size={15}/> WhatsApp enquiry</a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} SEA College of Nursing</span><span>Affiliation and recognition wording as published by SEA; verify current approvals with the college.</span></div></footer>}
