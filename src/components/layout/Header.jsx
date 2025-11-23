import { Search, Sun, Moon, Laptop, Grid3x3, User } from 'lucide-react'
import { useTheme } from '@/context/ThemeProvider'
import { useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

function Header({ onMenuClick }) {
  const { theme, setTheme } = useTheme()
  const [searchFocused, setSearchFocused] = useState(false)

  const getThemeIcon = () => {
    if (theme === 'light') return <Sun className="w-5 h-5" />
    if (theme === 'dark') return <Moon className="w-5 h-5" />
    return <Laptop className="w-5 h-5" />
  }

  const cycleTheme = () => {
    if (theme === 'light') setTheme('dark')
    else if (theme === 'dark') setTheme('grey')
    else setTheme('light')
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 gap-2 sm:gap-4">
        
        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-accent rounded-lg transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Search Bar */}
        <div className="flex-1 max-w-xs sm:max-w-sm lg:max-w-96">
          <div className={`
            relative group transition-all duration-200
            ${searchFocused ? 'scale-[1.02]' : ''}
          `}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              type="text"
              placeholder="Quick access"
              className="pl-10 pr-12 sm:pr-16 h-9 bg-accent/50 border-border focus:bg-accent focus:border-cyan-500/50 transition-all text-sm"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
            <kbd className="hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
              <span className="text-xs">⌘</span>/
            </kbd>
          </div>
        </div>

        {/* Right Side Items */}
        <div className="flex items-center gap-1 sm:gap-2">
          
          {/* Upgrade Button - Hidden on small mobile */}
          <Button 
            size="sm"
            className="hidden sm:flex bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-0 hover:from-cyan-600 hover:to-blue-700 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 font-medium h-9 px-3 sm:px-4 text-xs sm:text-sm"
          >
            Upgrade
          </Button>

          {/* Theme Toggle */}
          <Button 
            variant="outline" 
            size="icon"
            onClick={cycleTheme}
            className="h-9 w-9 bg-background border-border hover:bg-accent transition-all duration-200 hover:scale-110"
            title={`Switch to ${theme === 'light' ? 'dark' : theme === 'dark' ? 'grey' : 'light'} theme`}
          >
            {getThemeIcon()}
          </Button>

          {/* Grid Menu - Hidden on mobile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                size="icon"
                className="hidden sm:flex h-9 w-9 bg-background border-border hover:bg-accent transition-all duration-200 hover:scale-110"
              >
                <Grid3x3 className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-card border-border">
              <div className="grid grid-cols-3 gap-2 p-2">
                <button className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-accent transition-colors">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <span className="text-xs font-medium">Account</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-accent transition-colors">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shadow-md">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <span className="text-xs font-medium">Atz</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-accent transition-colors">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-md">
                    <span className="text-white font-bold">C</span>
                  </div>
                  <span className="text-xs font-medium">Commenda</span>
                </button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                size="icon"
                className="h-9 w-9 bg-background border-border hover:bg-accent transition-all duration-200 hover:scale-110 rounded-full p-0"
              >
                <Avatar className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 shadow-md">
                  <AvatarFallback className="bg-transparent text-white font-bold text-sm">
                    M
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72 bg-card border-border">
              {/* Profile Header */}
              <div className="flex items-center gap-3 p-4">
                <Avatar className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 shadow-lg">
                  <AvatarFallback className="bg-transparent text-white font-bold text-lg">
                    M
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold text-base">Manish Ubnare</p>
                  <p className="text-sm text-muted-foreground">manishub75@gmail.com</p>
                </div>
              </div>
              
              <DropdownMenuSeparator />
              
              {/* Manage Account Button */}
              <div className="px-2 py-2">
                <Button 
                  variant="outline" 
                  className="w-full justify-center border-cyan-500/50 text-cyan-600 hover:bg-cyan-500/10 font-medium text-sm"
                >
                  Manage your Nidavellir Account
                </Button>
              </div>

              <DropdownMenuSeparator />

              {/* Menu Items */}
              <DropdownMenuItem className="cursor-pointer">
                <User className="w-4 h-4 mr-3" />
                Home
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <User className="w-4 h-4 mr-3" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <User className="w-4 h-4 mr-3" />
                Security
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem className="text-red-600 focus:text-red-600 cursor-pointer">
                <span className="mr-3">🚪</span>
                Sign Out
              </DropdownMenuItem>

              {/* Footer Links */}
              <div className="p-3 pt-3 border-t border-border mt-2">
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
                  <span>•</span>
                  <a href="#" className="hover:text-foreground transition-colors">Terms</a>
                  <span>•</span>
                  <a href="#" className="hover:text-foreground transition-colors">Cookies</a>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

        </div>
      </div>
    </header>
  )
}

export default Header