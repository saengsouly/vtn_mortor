import { TrendingUp, TrendingDown, BarChart3, PieChart, Calendar } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPie, Pie, Cell } from "recharts";

const monthlyData = [
  { month: "ມ.ກ.", sales: 8, revenue: 3200000000 },
  { month: "ກ.ພ.", sales: 12, revenue: 4800000000 },
  { month: "ມີ.ນ.", sales: 10, revenue: 4100000000 },
  { month: "ເມ.ສ.", sales: 15, revenue: 6200000000 },
  { month: "ພ.ພ.", sales: 9, revenue: 3700000000 },
  { month: "ມິ.ຖ.", sales: 14, revenue: 5800000000 },
  { month: "ກ.ລ.", sales: 18, revenue: 7500000000 },
  { month: "ສ.ຫ.", sales: 16, revenue: 6600000000 },
  { month: "ກ.ຍ.", sales: 11, revenue: 4500000000 },
  { month: "ຕ.ລ.", sales: 13, revenue: 5300000000 },
  { month: "ພ.ຈ.", sales: 17, revenue: 7000000000 },
  { month: "ທ.ວ.", sales: 12, revenue: 4900000000 },
];

const brandData = [
  { name: "Toyota", value: 35, color: "hsl(43 96% 56%)" },
  { name: "Honda", value: 25, color: "hsl(142 76% 36%)" },
  { name: "Ford", value: 15, color: "hsl(217 91% 60%)" },
  { name: "Mazda", value: 12, color: "hsl(280 65% 60%)" },
  { name: "ອື່ນໆ", value: 13, color: "hsl(215 20% 55%)" },
];

export const ReportsPage = () => {
  const formatPrice = (price: number) => {
    return (price / 1000000000).toFixed(1) + "B";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">ລາຍງານ</h1>
          <p className="text-muted-foreground">ວິເຄາະຂໍ້ມູນການຂາຍ ແລະ ປະສິດທິພາບຂອງຮ້ານ</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-card border border-border rounded-lg text-sm hover:bg-muted transition-colors flex items-center gap-2">
            <Calendar className="w-4 h-4" /> ປີ 2024
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">ລາຍຮັບລວມ</p>
              <p className="text-2xl font-bold">₭ 63.6B</p>
            </div>
            <div className="flex items-center gap-1 text-success text-sm">
              <TrendingUp className="w-4 h-4" /> +18%
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">ລົດຂາຍໄດ້</p>
              <p className="text-2xl font-bold">155 ຄັນ</p>
            </div>
            <div className="flex items-center gap-1 text-success text-sm">
              <TrendingUp className="w-4 h-4" /> +12%
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">ສະເລ່ຍ/ຄັນ</p>
              <p className="text-2xl font-bold">₭ 410M</p>
            </div>
            <div className="flex items-center gap-1 text-success text-sm">
              <TrendingUp className="w-4 h-4" /> +5%
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">ລູກຄ້າໃໝ່</p>
              <p className="text-2xl font-bold">89</p>
            </div>
            <div className="flex items-center gap-1 text-destructive text-sm">
              <TrendingDown className="w-4 h-4" /> -3%
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">ລາຍຮັບລາຍເດືອນ</h3>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(43 96% 56%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(43 96% 56%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
                <XAxis dataKey="month" stroke="hsl(215 20% 55%)" fontSize={12} />
                <YAxis stroke="hsl(215 20% 55%)" fontSize={12} tickFormatter={(value) => formatPrice(value)} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(222 47% 8%)", 
                    border: "1px solid hsl(222 30% 18%)",
                    borderRadius: "8px"
                  }}
                  formatter={(value: number) => [`₭ ${(value / 1000000000).toFixed(1)}B`, "ລາຍຮັບ"]}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="hsl(43 96% 56%)" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Brand Distribution */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-2 mb-6">
            <PieChart className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">ການຂາຍຕາມຍີ່ຫໍ້</h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPie>
                <Pie
                  data={brandData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {brandData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(222 47% 8%)", 
                    border: "1px solid hsl(222 30% 18%)",
                    borderRadius: "8px"
                  }}
                  formatter={(value: number) => [`${value}%`, ""]}
                />
              </RechartsPie>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {brandData.map((brand) => (
              <div key={brand.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: brand.color }} />
                  <span>{brand.name}</span>
                </div>
                <span className="font-medium">{brand.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
