import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Megaphone, 
  Settings 
} from 'lucide-react';
import { Button } from '@/components/ui/button';

function AdminOverview() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[#2C3E50] mb-6">Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 mb-2">Total Sales</p>
          <p className="text-3xl font-bold text-[#2C3E50]">$45,231</p>
          <p className="text-sm text-green-600 mt-2">+12.5% from last month</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 mb-2">Orders Today</p>
          <p className="text-3xl font-bold text-[#2C3E50]">23</p>
          <p className="text-sm text-green-600 mt-2">+5 from yesterday</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 mb-2">Active Users</p>
          <p className="text-3xl font-bold text-[#2C3E50]">1,234</p>
          <p className="text-sm text-green-600 mt-2">+8.2% this week</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 mb-2">Low Stock Items</p>
          <p className="text-3xl font-bold text-red-600">8</p>
          <p className="text-sm text-gray-600 mt-2">Requires attention</p>
        </div>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-[#2C3E50] mb-4">Recent Orders</h3>
        <p className="text-gray-600">Order management coming soon...</p>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const location = useLocation();
  
  const navItems = [
    { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/products', label: 'Products', icon: Package },
    { path: '/admin/orders', label: 'Orders', icon: ShoppingCart },
    { path: '/admin/customers', label: 'Customers', icon: Users },
    { path: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/admin/marketing', label: 'Marketing', icon: Megaphone },
    { path: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-[#2C3E50] min-h-screen p-6">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-[#F5C842] rounded-lg flex items-center justify-center">
                <span className="text-[#2C3E50] font-bold text-xl">M</span>
              </div>
              <span className="text-xl font-bold text-white">Admin</span>
            </div>
          </div>
          <nav className="space-y-2">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start ${
                      isActive 
                        ? 'bg-[#F5C842] text-[#2C3E50] hover:bg-[#F5C842]/90' 
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/products" element={<div className="text-[#2C3E50]">Products Management</div>} />
            <Route path="/orders" element={<div className="text-[#2C3E50]">Orders Management</div>} />
            <Route path="/customers" element={<div className="text-[#2C3E50]">Customer Management</div>} />
            <Route path="/analytics" element={<div className="text-[#2C3E50]">Analytics Dashboard</div>} />
            <Route path="/marketing" element={<div className="text-[#2C3E50]">Marketing Tools</div>} />
            <Route path="/settings" element={<div className="text-[#2C3E50]">Settings</div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
