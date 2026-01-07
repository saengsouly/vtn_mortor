import { ArrowUpRight } from "lucide-react";

interface Sale {
  id: string;
  customer: string;
  vehicle: string;
  amount: number;
  date: string;
}

interface RecentSalesProps {
  sales: Sale[];
}

export const RecentSales = ({ sales }: RecentSalesProps) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('lo-LA', {
      style: 'currency',
      currency: 'LAK',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">ການຂາຍຫຼ້າສຸດ</h3>
        <button className="text-sm text-primary hover:underline flex items-center gap-1">
          ເບິ່ງທັງໝົດ <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
      <div className="space-y-4">
        {sales.map((sale, index) => (
          <div 
            key={sale.id}
            className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">
                  {sale.customer.charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-medium">{sale.customer}</p>
                <p className="text-sm text-muted-foreground">{sale.vehicle}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-primary">{formatPrice(sale.amount)}</p>
              <p className="text-xs text-muted-foreground">{sale.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
