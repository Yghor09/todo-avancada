export default function ThemeToggle(){
  const toggle = () => {
    document.documentElement.classList.toggle('dark')
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light')
  }
  return <button className="outline" onClick={toggle}>🌓 Tema</button>
}

// apply saved theme
const saved = localStorage.getItem('theme')
if (saved === 'dark') document.documentElement.classList.add('dark')
