import { NavLink, Outlet } from 'react-router-dom'

const linkStyle = ({ isActive }) => ({
  marginRight: 12,
  textDecoration: isActive ? 'underline' : 'none',
  fontWeight: isActive ? 900 : 500,
  color: isActive ? '#ffffffff' : '#ffffffff'
})

export default function Layout() {
  return (
    <article className = "layout">
      <header className = "header" style={{ padding: 16, borderBottom: '1px solid #ddd' }}>
        <NavLink to="/" style={linkStyle}>Главная</NavLink>
        <NavLink to="/about" style={linkStyle}>О нас</NavLink>
        <NavLink to="/product/42" style={linkStyle}>Купальник</NavLink>
      </header>
      <main style={{ padding: 16 }}>
        <Outlet />
      </main>
    </article>
  )
}


