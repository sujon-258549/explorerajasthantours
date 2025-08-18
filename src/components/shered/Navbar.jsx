"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  const pathname = usePathname(); // Get current path

  const logo = {
    url: "/",
    src: "/logo.png",
    alt: "Explore Rajasthan Tours",
    title: ""
  };

  const menu = [
    { title: "Home", url: "/" },
    { title: "About", url: "/about" },
    { title: "Services", url: "/services" },
    { title: "Contact", url: "/contact" },
  ];

  return (
    <header className="border-b py-3 shadow-sm sticky top-0 z-50 bg-white">
      <div className="container mx-auto flex items-center justify-between py-3 px-4 md:px-6">
        {/* Logo */}
        <a href={logo.url} className="flex items-center gap-2">
          <img
            src={logo.src}
            alt={logo.alt}
            className="h-10 md:h-12 w-auto object-contain"
          />
          <span className="text-lg md:text-xl font-bold text-orange-600 whitespace-nowrap">
            {logo.title}
          </span>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-1">
          <NavigationMenu>
            <NavigationMenuList className="gap-1">
              {menu.map((item) => renderMenuItem(item, pathname))}
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] sm:w-[300px]">
              <SheetHeader className="text-left">
                <SheetTitle>
                  <a href={logo.url} className="flex items-center gap-2">
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="h-8 w-auto object-contain"
                    />
                    <span className="text-base font-bold text-orange-600">
                      {logo.title}
                    </span>
                  </a>
                </SheetTitle>
              </SheetHeader>

              {/* Mobile Links */}
              <nav className="mt-6 flex flex-col space-y-3">
                {menu.map((item) => renderMobileMenuItem(item, pathname))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

// Desktop Menu Item Component
const renderMenuItem = (item, pathname) => {
  const isActive = pathname === item.url;

  if (item.items) {
    return (
      <NavigationMenuItem key={item.title}>
        <NavigationMenuTrigger
          className={`text-base font-semibold px-3 py-2 hover:bg-gray-50 ${
            isActive ? "text-[#f69228]" : ""
          }`}
        >
          {item.title}
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="grid gap-1 p-2 w-[200px]">
            {item.items.map((subItem) => (
              <li key={subItem.title}>
                <NavigationMenuLink
                  href={subItem.url}
                  className={`block px-3 py-2 rounded-md text-sm hover:bg-gray-50 ${
                    pathname === subItem.url ? "text-[#f69228]" : ""
                  }`}
                >
                  {subItem.title}
                </NavigationMenuLink>
              </li>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
    );
  }

  return (
    <NavigationMenuItem key={item.title}>
      <NavigationMenuLink
        href={item.url}
        className={`text-[14px] font-medium px-3 py-2 rounded-md hover:bg-gray-50 ${
          isActive ? "text-[#f69228]" : ""
        }`}
      >
        {item.title}
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};

// Mobile Menu Item Component
const renderMobileMenuItem = (item, pathname) => {
  const isActive = pathname === item.url;

  if (item.items) {
    return (
      <div key={item.title} className="flex flex-col space-y-2">
        <span className="py-1 font-medium text-base">{item.title}</span>
        <nav className="pl-4 flex flex-col space-y-2">
          {item.items.map((subItem) => (
            <a
              key={subItem.title}
              href={subItem.url}
              className={`text-sm py-1 hover:underline ${
                pathname === subItem.url ? "text-[#f69228]" : ""
              }`}
            >
              {subItem.title}
            </a>
          ))}
        </nav>
      </div>
    );
  }

  return (
    <a
      key={item.title}
      href={item.url}
      className={`block py-1 font-medium text-base hover:underline ${
        isActive ? "text-[#f69228]" : ""
      }`}
    >
      {item.title}
    </a>
  );
};

export default Navbar;
