import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  FlaskConical,
  Palette,
  Code,
  FolderKanban,
  BookOpen,
  Settings,
  ChevronLeft,
  ChevronRight,
  Menu,
} from "lucide-react";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const isMobile = useMediaQuery("(max-width: 768px)");
  
  if (isMobile) {
    return (
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      className={cn(
        "relative flex flex-col border-r bg-background/80 backdrop-blur-sm transition-all duration-300",
        collapsed ? "w-16" : "w-64",
        className
      )}
    >
      <div className="flex h-14 items-center border-b px-3 py-2">
        {!collapsed && (
          <h2 className="text-lg font-semibold">AI Agency</h2>
        )}
        <Button
          variant="ghost"
          size="icon"
          className={cn("ml-auto", collapsed && "mx-auto")}
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
          <span className="sr-only">
            {collapsed ? "Expand" : "Collapse"} Sidebar
          </span>
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <SidebarContent collapsed={collapsed} />
      </ScrollArea>
    </div>
  );
}

interface SidebarContentProps {
  collapsed?: boolean;
}

function SidebarContent({ collapsed }: SidebarContentProps) {
  const location = useLocation();
  
  const routes = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard className="h-5 w-5" />,
      href: "/",
    },
    {
      title: "AI Agents",
      icon: <Users className="h-5 w-5" />,
      href: "/agents",
    },
    {
      title: "Research Hub",
      icon: <FlaskConical className="h-5 w-5" />,
      href: "/research",
    },
    {
      title: "Design Studio",
      icon: <Palette className="h-5 w-5" />,
      href: "/design",
    },
    {
      title: "Development",
      icon: <Code className="h-5 w-5" />,
      href: "/development",
    },
    {
      title: "Projects",
      icon: <FolderKanban className="h-5 w-5" />,
      href: "/projects",
    },
    {
      title: "Knowledge Base",
      icon: <BookOpen className="h-5 w-5" />,
      href: "/knowledge",
    },
    {
      title: "Settings",
      icon: <Settings className="h-5 w-5" />,
      href: "/settings",
    },
  ];

  return (
    <div className="flex flex-col gap-1 p-2">
      {routes.map((route) => (
        <Link
          key={route.href}
          to={route.href}
          className={cn(
            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
            location.pathname === route.href && "bg-accent text-accent-foreground",
            collapsed && "justify-center px-2"
          )}
        >
          {route.icon}
          {!collapsed && <span>{route.title}</span>}
        </Link>
      ))}
    </div>
  );
}