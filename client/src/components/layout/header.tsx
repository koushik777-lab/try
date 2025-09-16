import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";
import { Menu, X, ShoppingCart, User, LogOut, Settings } from "lucide-react";
import AuthModal from "@/components/modals/auth-modal";

export default function Header() {
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const { user, logout } = useAuth();

  const openAuthModal = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const navigation = [
    { name: 'Home', href: '/' },
    { 
      name: 'Store', 
      href: '/store',
      dropdownItems: [
        { name: 'All Products', href: '/store' },
        { name: 'Rudraksha', href: '/store?category=rudraksha' },
        { name: 'Handicraft', href: '/store?category=handicraft' },
        { name: 'Spiritual Items', href: '/store?category=spiritual' },
      ]
    },
    { 
      name: 'Travel', 
      href: '/travel',
      dropdownItems: [
        { name: 'All Packages', href: '/travel' },
        { name: 'India Tours', href: '/travel?destination=india' },
        { name: 'International', href: '/travel?destination=international' },
      ]
    },
    { name: 'Accommodation', href: '/accommodation' },
    { name: 'Shraddha Kriya', href: '/shraddha-kriya' },
  ];

  return (
    <>
      {/* Promo Banner */}
      <div className="bg-gradient-to-r from-primary to-accent text-white text-center py-2 px-4 text-sm">
        <span className="font-medium">
          🎁 A SPECIAL GIFT FOR YOU! 🎁 GET EXCLUSIVE SAVINGS ON PRODUCTS WITH CODE "SHIVA15"
        </span>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm border-b border-border sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3" data-testid="logo-link">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">🕉️</span>
              </div>
              <div>
                <h1 className="text-xl font-serif font-bold text-foreground">SHIVA SADHANA</h1>
                <p className="text-xs text-muted-foreground">Your Spiritual Partner</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <div key={item.name} className="relative group">
                  {item.dropdownItems ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="text-foreground hover:text-primary font-medium">
                          {item.name} ▼
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        {item.dropdownItems.map((dropdownItem) => (
                          <DropdownMenuItem key={dropdownItem.name} asChild>
                            <Link href={dropdownItem.href} data-testid={`nav-${dropdownItem.name.toLowerCase().replace(/\s+/g, '-')}`}>
                              {dropdownItem.name}
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <Link 
                      href={item.href} 
                      className={`text-foreground hover:text-primary font-medium transition-colors ${
                        location === item.href ? 'text-primary' : ''
                      }`}
                      data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" data-testid="cart-button">
                <ShoppingCart className="h-5 w-5" />
                <span className="ml-1 bg-accent text-white text-xs rounded-full px-2 py-1">0</span>
              </Button>

              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center space-x-2" data-testid="user-menu">
                      <User className="h-4 w-4" />
                      <span className="hidden md:inline">{user.firstName}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard" data-testid="dashboard-link">
                        <User className="mr-2 h-4 w-4" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    {user.isAdmin && (
                      <DropdownMenuItem asChild>
                        <Link href="/admin" data-testid="admin-link">
                          <Settings className="mr-2 h-4 w-4" />
                          Admin Panel
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={logout} data-testid="logout-button">
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button 
                  onClick={() => openAuthModal('login')}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  data-testid="login-button"
                >
                  Login
                </Button>
              )}

              {/* Mobile Menu */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden" data-testid="mobile-menu-trigger">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <div className="flex flex-col space-y-4 mt-8">
                    {navigation.map((item) => (
                      <div key={item.name}>
                        <Link 
                          href={item.href}
                          className="block py-2 text-lg font-medium hover:text-primary transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                          data-testid={`mobile-nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {item.name}
                        </Link>
                        {item.dropdownItems && (
                          <div className="ml-4 space-y-2">
                            {item.dropdownItems.map((dropdownItem) => (
                              <Link 
                                key={dropdownItem.name}
                                href={dropdownItem.href}
                                className="block py-1 text-muted-foreground hover:text-primary"
                                onClick={() => setMobileMenuOpen(false)}
                                data-testid={`mobile-nav-${dropdownItem.name.toLowerCase().replace(/\s+/g, '-')}`}
                              >
                                {dropdownItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>
      </header>

      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  );
}
