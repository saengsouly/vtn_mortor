import { useState } from "react";
import { Search, Filter, Calendar, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const sales = [
  { id: "1", orderNumber: "VTN-2024-001", customer: "ທ່ານ ສົມສັກ", vehicle: "Toyota Camry 2024", amount: 450000000, date: "15/12/2024", status: "completed" as const },
  { id: "2", orderNumber: "VTN-2024-002", customer: "ທ່ານ ບຸນມີ", vehicle: "Honda Accord 2023", amount: 420000000, date: "14/12/2024", status: "completed" as const },
  { id: "3", orderNumber: "VTN-2024-003", customer: "ນາງ ມະນີ", vehicle: "Mazda 3 2024", amount: 350000000, date: "12/12/2024", status: "pending" as const },
  { id: "4", orderNumber: "VTN-2024-004", customer: "ທ່ານ ວິໄລ", vehicle: "Ford Everest 2024", amount: 680000000, date: "10/12/2024", status: "completed" as const },
  { id: "5", orderNumber: "VTN-2024-005", customer: "ນາງ ສີສະຫວັນ", vehicle: "Honda CR-V 2023", amount: 380000000, date: "08/12/2024", status: "cancelled" as const },
  { id: "6", orderNumber: "VTN-2024-006", customer: "ທ່ານ ພູວຽງ", vehicle: "Toyota Fortuner 2024", amount: 620000000, date: "05/12/2024", status: "completed" as const },
];

const statusStyles = {
  completed: "bg-success/20 text-success border-success/30",
  pending: "bg-warning/20 text-warning border-warning/30",
  cancelled: "bg-destructive/20 text-destructive border-destructive/30",
};

const statusLabels = {
  completed: "ສຳເລັດ",
  pending: "ລໍຖ້າ",
  cancelled: "ຍົກເລີກ",
};

export const SalesPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSales = sales.filter(
    (s) =>
      s.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.vehicle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalSales = sales.filter(s => s.status === "completed").reduce((sum, s) => sum + s.amount, 0);
  const completedCount = sales.filter(s => s.status === "completed").length;
  const pendingCount = sales.filter(s => s.status === "pending").length;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('lo-LA', {
      style: 'currency',
      currency: 'LAK',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">ການຂາຍ</h1>
        <p className="text-muted-foreground">ຈັດການຄຳສັ່ງຊື້ ແລະ ການຂາຍທັງໝົດ</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-success/20">
              <DollarSign className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">ຍອດຂາຍທັງໝົດ</p>
              <p className="text-xl font-bold">{formatPrice(totalSales)}</p>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-primary/20">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">ສຳເລັດ</p>
              <p className="text-xl font-bold">{completedCount} ລາຍການ</p>
            </div>
          </div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-warning/20">
              <Calendar className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">ລໍຖ້າດຳເນີນການ</p>
              <p className="text-xl font-bold">{pendingCount} ລາຍການ</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="ຄົ້ນຫາຄຳສັ່ງຊື້..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card border-border"
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" /> ກັ່ນຕອງ
        </Button>
      </div>

      {/* Sales Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ເລກຄຳສັ່ງຊື້</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ລູກຄ້າ</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ລົດ</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ຈຳນວນ</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ວັນທີ</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ສະຖານະ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredSales.map((sale, index) => (
              <tr 
                key={sale.id} 
                className="table-row-hover animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="px-6 py-4 font-medium text-primary">{sale.orderNumber}</td>
                <td className="px-6 py-4">{sale.customer}</td>
                <td className="px-6 py-4 text-muted-foreground">{sale.vehicle}</td>
                <td className="px-6 py-4 font-semibold">{formatPrice(sale.amount)}</td>
                <td className="px-6 py-4 text-muted-foreground">{sale.date}</td>
                <td className="px-6 py-4">
                  <Badge variant="outline" className={cn("border", statusStyles[sale.status])}>
                    {statusLabels[sale.status]}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
