import { useState } from "react";
import { Search, Plus, Phone, Mail, MoreVertical, Edit, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const customers = [
  { id: "1", name: "ທ່ານ ສົມສັກ ສີສະຫວັດ", phone: "020 5555 1234", email: "somsak@email.com", totalPurchases: 2, totalSpent: 870000000 },
  { id: "2", name: "ທ່ານ ບຸນມີ ແກ້ວມະນີ", phone: "020 5555 5678", email: "bounmy@email.com", totalPurchases: 1, totalSpent: 420000000 },
  { id: "3", name: "ນາງ ມະນີ ສຸວັນນະ", phone: "020 5555 9012", email: "manee@email.com", totalPurchases: 1, totalSpent: 350000000 },
  { id: "4", name: "ທ່ານ ວິໄລ ພົມມະວົງ", phone: "020 5555 3456", email: "vilai@email.com", totalPurchases: 3, totalSpent: 1200000000 },
  { id: "5", name: "ນາງ ສີສະຫວັນ ຈັນທະລາ", phone: "020 5555 7890", email: "sisavan@email.com", totalPurchases: 1, totalSpent: 380000000 },
  { id: "6", name: "ທ່ານ ພູວຽງ ແສງສຸລິຍາ", phone: "020 5555 2345", email: "phouvieng@email.com", totalPurchases: 2, totalSpent: 920000000 },
];

export const CustomersPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">ລູກຄ້າ</h1>
          <p className="text-muted-foreground">ຈັດການຂໍ້ມູນລູກຄ້າຂອງທ່ານ</p>
        </div>
        <Button className="gradient-primary text-primary-foreground gap-2 shadow-lg shadow-primary/25">
          <Plus className="w-4 h-4" /> ເພີ່ມລູກຄ້າໃໝ່
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="ຄົ້ນຫາລູກຄ້າ..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-card border-border"
        />
      </div>

      {/* Customer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((customer, index) => (
          <div
            key={customer.id}
            className="bg-card rounded-xl border border-border p-6 card-hover animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                  <span className="text-lg font-bold text-primary-foreground">
                    {customer.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold">{customer.name}</h3>
                  <p className="text-sm text-muted-foreground">{customer.totalPurchases} ການຊື້</p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger className="p-2 hover:bg-accent rounded-lg transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem className="gap-2">
                    <Edit className="w-4 h-4" /> ແກ້ໄຂ
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 text-destructive">
                    <Trash2 className="w-4 h-4" /> ລຶບ
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>{customer.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>{customer.email}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">ຍອດຊື້ທັງໝົດ</p>
              <p className="text-xl font-bold text-primary">{formatPrice(customer.totalSpent)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
