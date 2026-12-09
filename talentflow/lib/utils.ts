
export function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function getStatusColor(status: string) {
  const colors: Record<string, string> = {
    Applied: "bg-blue-50 text-blue-700",
    Screening: "bg-amber-50 text-amber-700",
    Interview: "bg-purple-50 text-purple-700",
    Offered: "bg-indigo-50 text-indigo-700",
    Hired: "bg-emerald-50 text-emerald-700",
    Rejected: "bg-red-50 text-red-700",
    Scheduled: "bg-blue-50 text-blue-700",
    Completed: "bg-emerald-50 text-emerald-700",
    Cancelled: "bg-red-50 text-red-700",
    Active: "bg-emerald-50 text-emerald-700",
    Closed: "bg-gray-100 text-gray-600",
  };

  return colors[status] || "bg-gray-100 text-gray-600";
}
