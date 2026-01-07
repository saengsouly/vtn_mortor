import { 
  LayoutDashboard, 
  Car, 
  Users, 
  ShoppingCart, 
  Settings, 
  TrendingUp,
  LogOut,
  ChevronLeft,
  ChevronRight,
  CalendarCheck,
  ShoppingBag
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { User } from "@supabase/supabase-js";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout?: () => void;
  user?: User | null;
}

const menuItems = [
  { id: "dashboard", label: "ແດຊບອດ", icon: LayoutDashboard },
  { id: "vehicles", label: "ຈັດການລົດ", icon: Car },
  { id: "brands", label: "ແບຣນ", icon: Car },
  { id: "reservations", label: "ການຈອງ/ມັດຈຳ", icon: CalendarCheck },
  { id: "purchases", label: "ຮັບຊື້ລົດ", icon: ShoppingBag },
  { id: "customers", label: "ລູກຄ້າ", icon: Users },
  { id: "sales", label: "ການຂາຍ", icon: ShoppingCart },
  { id: "reports", label: "ລາຍງານ", icon: TrendingUp },
  { id: "settings", label: "ຕັ້ງຄ່າ", icon: Settings },
];

export const Sidebar = ({ activeTab, onTabChange, onLogout, user }: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);

  const getUserInitials = () => {
    if (user?.email) {
      return user.email.charAt(0).toUpperCase();
    }
    return "U";
  };

  const getUserEmail = () => {
    return user?.email || "user@vtnmotor2.la";
  };

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300 z-50",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <Car className="w-6 h-6 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="animate-fade-in">
              <h1 className="text-xl font-bold text-gradient">VTN Motor2</h1>
              <p className="text-xs text-muted-foreground">Admin Panel</p>
            </div>
          )}
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item, index) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={cn(
              "nav-item w-full",
              activeTab === item.id && "active",
              collapsed && "justify-center px-3"
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <item.icon className={cn("w-5 h-5", collapsed && "mx-auto")} />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-sidebar-border">
        <div className={cn(
          "flex items-center gap-3",
          collapsed && "justify-center"
        )}>
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
            <span className="text-sm font-semibold">{getUserInitials()}</span>
          </div>
          {!collapsed && (
            <div className="flex-1 animate-fade-in min-w-0">
              <p className="text-sm font-medium truncate">{getUserEmail()}</p>
              <p className="text-xs text-muted-foreground">Admin</p>
            </div>
          )}
          {!collapsed && onLogout && (
            <button 
              onClick={onLogout}
              className="p-2 hover:bg-destructive/20 rounded-lg transition-colors group"
              title="ອອກຈາກລະບົບ"
            >
              <LogOut className="w-4 h-4 text-muted-foreground group-hover:text-destructive" />
            </button>
          )}
        </div>
        {collapsed && onLogout && (
          <button 
            onClick={onLogout}
            className="w-full mt-2 p-2 hover:bg-destructive/20 rounded-lg transition-colors group flex items-center justify-center"
            title="ອອກຈາກລະບົບ"
          >
            <LogOut className="w-4 h-4 text-muted-foreground group-hover:text-destructive" />
          </button>
        )}
      </div>
    </aside>
  );
};
