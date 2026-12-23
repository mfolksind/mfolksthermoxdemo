"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight, User, ShoppingCart } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { AuthModal } from "@/components/auth/AuthModal";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { getStoredUser, type ApiUser } from "@/lib/api";
import { buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const productLinks = [
  {
    title: "Thermal Spray Wires",
    spec: "Zinc, Aluminum, NiCr & custom alloys",
    href: "/products?search=wire",
    image: "/media/shaft-coating.jpg",
  },
  {
    title: "Thermal Spray Powders",
    spec: "Carbides, ceramics & metal powders",
    href: "/products?search=powder",
    image: "/media/interior-coating.jpg",
  },
  {
    title: "Machinery & Plants",
    spec: "HVOF, arc spray & coating booths",
    href: "/products?search=gun",
    image: "/media/operator-cutout.png",
  },
];

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Sustainability", href: "/sustainability" },

];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [pastHero, setPastHero] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [authOpen, setAuthOpen] = React.useState(false);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [user, setUser] = React.useState<ApiUser | null>(null);

  const solidNav = !isHome || pastHero;

  React.useEffect(() => {
    setUser(getStoredUser());
    const openCart = () => setCartOpen(true);
    window.addEventListener("thermox:open-cart", openCart);
    return () => window.removeEventListener("thermox:open-cart", openCart);
  }, []);

  React.useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const linkClass = cn(
    navigationMenuTriggerStyle(),
    "bg-transparent text-sm font-medium transition-colors",
    solidNav
      ? "text-[#0B1221] hover:text-[#000080] hover:bg-[#E9EEF4]/60"
      : "text-white/90 hover:text-white hover:bg-white/10"
  );

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 h-20 w-full transition-all duration-300",
          solidNav
            ? "bg-white/95 backdrop-blur-md border-b border-border/70 shadow-[0_2px_16px_rgba(11,18,33,0.05)]"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between pl-2 pr-4 sm:pl-3 sm:pr-6 lg:pl-4 lg:pr-8">
          <BrandLogo variant={solidNav ? "light" : "dark"} />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center">
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                <NavigationMenuItem>
                  <NavigationMenuLink href="/about" className={linkClass}>
                    About
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={cn(
                      "bg-transparent text-sm font-medium transition-colors",
                      solidNav
                        ? "text-[#0B1221] hover:text-[#000080] hover:bg-[#E9EEF4]/60 data-[state=open]:bg-[#E9EEF4]/60"
                        : "text-white/90 hover:text-white hover:bg-white/10 data-[state=open]:bg-white/10"
                    )}
                  >
                    Products
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[460px] gap-2 p-3 bg-white rounded-xl">
                      {productLinks.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink
                            href={item.href}
                            className="flex items-center gap-3.5 rounded-xl p-2.5 transition-colors hover:bg-[#F4F6F9] group"
                          >
                            <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-[#E9EEF4] border border-border/60">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-semibold text-[#0B1221] group-hover:text-[#000080] flex items-center gap-1.5">
                                {item.title}
                                <ArrowUpRight className="h-3.5 w-3.5 text-[#189947] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                              </div>
                              <p className="text-xs text-[#4D5B6E] truncate mt-0.5">
                                {item.spec}
                              </p>
                            </div>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {navLinks.slice(1).map((item) => (
                  <NavigationMenuItem key={item.label}>
                    <NavigationMenuLink href={item.href} className={linkClass}>
                      {item.label}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Desktop CTA + Mobile Drawer */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Shopping Cart"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "hidden sm:inline-flex rounded-full transition-colors",
                solidNav
                  ? "text-[#0B1221] hover:bg-[#E9EEF4]"
                  : "text-white/90 hover:bg-white/10 hover:text-white"
              )}
            >
              <ShoppingCart className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "hidden sm:inline-flex items-center gap-2 rounded-full px-4 h-10 text-sm font-medium transition-colors",
                solidNav
                  ? "text-[#0B1221] hover:bg-[#E9EEF4]"
                  : "text-white/90 hover:bg-white/10 hover:text-white"
              )}
            >
              <User className="h-4 w-4" />
              <span>{user ? user.name.split(" ")[0] : "Sign In"}</span>
            </button>

            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "hidden sm:inline-flex rounded-full px-6 h-10 font-semibold transition-colors",
                solidNav
                  ? "border-[#000080] text-[#000080] hover:bg-[#000080] hover:text-white"
                  : "border-white/60 bg-white/10 text-white hover:bg-white hover:text-[#0B1221]"
              )}
            >
              Get a Quote
            </a>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                aria-label="Open menu"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "lg:hidden transition-colors",
                  solidNav
                    ? "text-[#0B1221] hover:bg-[#E9EEF4]"
                    : "text-white hover:bg-white/15"
                )}
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[360px] bg-white">
                <SheetHeader className="border-b border-border pb-4 text-left">
                  <SheetTitle className="sr-only">Navigation</SheetTitle>
                  <BrandLogo variant="light" />
                </SheetHeader>
                <nav className="flex flex-col gap-2 py-6">
                  <a
                    href="#products"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-base font-semibold text-[#0B1221] hover:bg-[#F4F6F9] hover:text-[#000080]"
                  >
                    Products
                  </a>
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-3 py-2.5 text-base font-semibold text-[#0B1221] hover:bg-[#F4F6F9] hover:text-[#000080]"
                    >
                      {link.label}
                    </a>
                  ))}
                  <div className="pt-4 mt-2 border-t border-border">
                    <a
                      href="#contact"
                      onClick={() => setOpen(false)}
                      className={cn(
                        buttonVariants(),
                        "w-full rounded-full bg-[#000080] text-white hover:bg-[#000080]/90 h-11 font-semibold"
                      )}
                    >
                      Get a Quote
                    </a>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthChange={setUser}
      />
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}
