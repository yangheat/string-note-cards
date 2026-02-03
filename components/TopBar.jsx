"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { t } from "@/lib/i18n.js";
import { useAppStore } from "@/app/providers.jsx";
import { Button } from "@/components/ui/button.jsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.jsx";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu.jsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.jsx";
import { Switch } from "@/components/ui/switch.jsx";
import { Label } from "@/components/ui/label.jsx";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet.jsx";
import { Separator } from "@/components/ui/separator.jsx";
import { cn } from "@/lib/utils";

export default function TopBar() {
  const { locale, theme, setLocale, setTheme, resetSettings } = useAppStore();
  const pathname = usePathname();
  const isActive = (path) => pathname === path;

  const menuItems = [
    { href: "/", label: t(locale, "menuHome") },
    { href: "/string-note-cards", label: t(locale, "menuCards") },
    { href: "/chord-cards", label: t(locale, "moduleChordTitle") },
    { href: "/pentatonic", label: t(locale, "menuPentatonic") },
    { href: "/metronome", label: t(locale, "menuMetronome") },
  ];
  const utilityItems = [
    { href: "/settings", label: t(locale, "menuSettings") },
    { href: "/feedback", label: t(locale, "menuFeedback") },
    { href: "/credits", label: t(locale, "menuCredits") },
  ];

  return (
    <header className="topbar">
      <div className="brand">
        <div className="logo">SN</div>
        <div>
          <div className="title">{t(locale, "appTitle")}</div>
          <div className="subtitle">{t(locale, "appSubtitle")}</div>
        </div>
      </div>

      <NavigationMenu className="hidden lg:flex">
        <NavigationMenuList>
          {menuItems.map((item) => (
            <NavigationMenuItem key={item.href}>
              <NavigationMenuLink asChild>
                <Link
                  href={item.href}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "w-[170px] justify-center truncate bg-transparent text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                    isActive(item.href) && "bg-accent text-accent-foreground"
                  )}
                >
                  {item.label}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>

      <div className="hidden items-center gap-3 lg:flex">
        <div className="flex items-center gap-2">
          <Label htmlFor="theme-toggle">{t(locale, "darkMode")}</Label>
          <Switch
            id="theme-toggle"
            checked={theme === "dark"}
            onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
          />
        </div>
        <Select value={locale} onValueChange={setLocale}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder={t(locale, "language")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ko">한국어</SelectItem>
            <SelectItem value="en">English</SelectItem>
          </SelectContent>
        </Select>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">{t(locale, "menuMore")}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {utilityItems.map((item) => (
              <DropdownMenuItem key={item.href} asChild>
                <Link href={item.href}>{item.label}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center justify-end gap-3 lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px]">
            <SheetHeader>
              <SheetTitle>{t(locale, "menuTitle")}</SheetTitle>
            </SheetHeader>
            <div className="mt-6 flex flex-col gap-4">
              <nav className="grid gap-2">
                {menuItems.map((item) => (
                  <Button
                    key={item.href}
                    variant={isActive(item.href) ? "secondary" : "ghost"}
                    className="justify-start"
                    asChild
                  >
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                ))}
              </nav>
              <Separator />
              <div className="grid gap-2">
                <div className="text-xs font-semibold uppercase text-muted-foreground">
                  {t(locale, "menuMore")}
                </div>
                {utilityItems.map((item) => (
                  <Button key={item.href} variant="ghost" className="justify-start" asChild>
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                ))}
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <Label htmlFor="theme-toggle-mobile">{t(locale, "darkMode")}</Label>
                <Switch
                  id="theme-toggle-mobile"
                  checked={theme === "dark"}
                  onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                />
              </div>
              <Select value={locale} onValueChange={setLocale}>
                <SelectTrigger>
                  <SelectValue placeholder={t(locale, "language")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ko">한국어</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
