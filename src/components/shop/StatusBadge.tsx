import { Badge } from "@/components/ui/badge";
import type { OrderStatus } from "@/lib/types";
export function StatusBadge({ status }: { status: OrderStatus }) {
  return <Badge variant={status === "Selesai" ? "default" : "secondary"}>{status}</Badge>;
}
