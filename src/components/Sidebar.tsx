import { User, ShoppingBag, FileText, MapPin, LogOut } from 'lucide-react'
import { Link } from 'react-router'

interface SidebarItem {
  label: string
  href: string
  icon: string
  active: boolean
}

interface SidebarProps {
  title: string
  items: SidebarItem[]
  hasDivider?: boolean
}

const iconMap: Record<string, React.ReactNode> = {
  User: <User className="w-4 h-4" />,
  ShoppingBag: <ShoppingBag className="w-4 h-4" />,
  FileText: <FileText className="w-4 h-4" />,
  MapPin: <MapPin className="w-4 h-4" />,
  LogOut: <LogOut className="w-4 h-4" />,
}

export default function Sidebar({ title, items, hasDivider = false }: SidebarProps) {
  return (
    <aside className="w-64 flex-shrink-0 hidden md:block">
      <h2 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">{title}</h2>
      <nav className="space-y-1">
        {items.map((item, i) => (
          <Link
            key={i}
            to={item.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
              item.active
                ? 'bg-black text-white'
                : 'text-gray-600 hover:bg-gray-50 hover:text-black'
            }`}
          >
            {iconMap[item.icon]}
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      {hasDivider && <div className="border-t my-4" />}
    </aside>
  )
}
