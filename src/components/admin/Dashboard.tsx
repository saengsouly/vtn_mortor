import { Car, Users, ShoppingCart, TrendingUp, DollarSign, Package } from "lucide-react";
import { StatsCard } from "./StatsCard";
import { VehicleTable } from "./VehicleTable";
import { RecentSales } from "./RecentSales";

const stats = [
  { title: "ລວມຍອດຂາຍ", value: "₭ 2.4B", change: "+12.5%", changeType: "positive" as const, icon: DollarSign },
  { title: "ລົດໃນສາງ", value: "48", change: "+3 ໃໝ່", changeType: "positive" as const, icon: Car },
  { title: "ລູກຄ້າທັງໝົດ", value: "324", change: "+18", changeType: "positive" as const, icon: Users },
  { title: "ການຂາຍເດືອນນີ້", value: "12", change: "-2", changeType: "negative" as const, icon: ShoppingCart },
];

const vehicles = [
  { id: "1", name: "Toyota Camry", brand: "Toyota", year: 2024, price: 450000000, status: "available" as const },
  { id: "2", name: "Honda CR-V", brand: "Honda", year: 2023, price: 380000000, status: "reserved" as const },
  { id: "3", name: "Ford Ranger", brand: "Ford", year: 2024, price: 520000000, status: "available" as const },
  { id: "4", name: "Mazda CX-5", brand: "Mazda", year: 2023, price: 420000000, status: "sold" as const },
  { id: "5", name: "Hyundai Tucson", brand: "Hyundai", year: 2024, price: 390000000, status: "available" as const },
];

const recentSales = [
  { id: "1", customer: "ທ່ານ ສົມສັກ", vehicle: "Toyota Camry 2024", amount: 450000000, date: "15 ທ.ວ. 2024" },
  { id: "2", customer: "ທ່ານ ບຸນມີ", vehicle: "Honda Accord 2023", amount: 420000000, date: "14 ທ.ວ. 2024" },
  { id: "3", customer: "ນາງ ມະນີ", vehicle: "Mazda 3 2024", amount: 350000000, date: "12 ທ.ວ. 2024" },
  { id: "4", customer: "ທ່ານ ວິໄລ", vehicle: "Ford Everest 2024", amount: 680000000, date: "10 ທ.ວ. 2024" },
];

export const Dashboard = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">ແດຊບອດ</h1>
        <p className="text-muted-foreground">ຍິນດີຕ້ອນຮັບກັບມາ! ນີ້ແມ່ນສະຫຼຸບຂອງຮ້ານຂອງທ່ານ.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={stat.title} {...stat} index={index} />
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vehicle Table */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">ລົດໃນສາງ</h2>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              + ເພີ່ມລົດໃໝ່
            </button>
          </div>
          <VehicleTable vehicles={vehicles} />
        </div>

        {/* Recent Sales */}
        <div>
          <RecentSales sales={recentSales} />
        </div>
      </div>
    </div>
  );
};
