import { Home, Link2, Globe, BarChart3, QrCode, Sparkles, CreditCard, ChevronDown, X } from 'lucide-react'
import { useState } from 'react'

function Sidebar({ isOpen, onClose }) {
  const [activeItem, setActiveItem] = useState('Dashboard')
  const [billingOpen, setBillingOpen] = useState(false)

  const navItems = [
    { icon: Home, label: 'Dashboard', href: '/' },
    { icon: Link2, label: 'Links', href: '/links' },
    { icon: Globe, label: 'Domains', href: '/domains' },
    { icon: BarChart3, label: 'Analytics', href: '/analytics' },
    { icon: QrCode, label: 'QR-Codes', href: '/qr-codes' },
  ]

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 h-screen bg-card border-r border-border flex-col sticky top-0">
        <SidebarContent 
          activeItem={activeItem}
          setActiveItem={setActiveItem}
          navItems={navItems}
          billingOpen={billingOpen}
          setBillingOpen={setBillingOpen}
        />
      </aside>

      {/* Mobile Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-screen w-64 bg-card border-r border-border
        transform transition-transform duration-300 ease-in-out lg:hidden
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-accent rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <SidebarContent 
          activeItem={activeItem}
          setActiveItem={setActiveItem}
          navItems={navItems}
          billingOpen={billingOpen}
          setBillingOpen={setBillingOpen}
          onClose={onClose}
        />
      </aside>
    </>
  )
}

function SidebarContent({ activeItem, setActiveItem, navItems, billingOpen, setBillingOpen, onClose }) {
  return (
    <>
      {/* Logo Section */}
      <div className="p-6 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <span className="text-2xl font-bold text-foreground">Atz</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            active={activeItem === item.label}
            onClick={() => {
              setActiveItem(item.label)
              onClose?.()
            }}
          />
        ))}

        <div className="pt-6 pb-2">
          <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            AI Features
          </p>
        </div>

        <NavItem
          icon={Sparkles}
          label="Atz AI"
          active={activeItem === 'Atz AI'}
          onClick={() => {
            setActiveItem('Atz AI')
            onClose?.()
          }}
          gradient={true}
        />

        <div className="pt-6 pb-2">
          <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Others
          </p>
        </div>

        <div>
          <button
            onClick={() => setBillingOpen(!billingOpen)}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-accent transition-all duration-200"
          >
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5" />
              <span>Billing</span>
            </div>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                billingOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          
          {billingOpen && (
            <div className="ml-11 mt-1 space-y-1">
              <a href="#" className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                Subscription
              </a>
              <a href="#" className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                Invoices
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border flex-shrink-0">
        <div className="flex items-center gap-2 px-3">
          <span className="text-xs text-muted-foreground">By</span>
          <span className="text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
            Nidavellir
          </span>
        </div>
      </div>
    </>
  )
}

function NavItem({ icon: Icon, label, active, onClick, gradient }) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
        transition-all duration-200 group relative overflow-hidden
        ${active 
          ? 'bg-accent text-foreground shadow-sm' 
          : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
        }
      `}
    >
      {active && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-cyan-500 to-blue-600 rounded-r-full" />
      )}

      <div className={`
        relative transition-transform duration-200 group-hover:scale-110
        ${gradient ? 'text-transparent bg-gradient-to-br from-cyan-500 to-blue-600 bg-clip-text' : ''}
      `}>
        <Icon className="w-5 h-5" />
      </div>

      <span>{label}</span>

      {!active && (
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-blue-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
    </button>
  )
}

export default Sidebar