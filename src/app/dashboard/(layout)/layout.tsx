import { AdminLayout } from "@/components/admin/admin-layout";
import ProtectedRoute from "@/components/layout/ProtectedRoute";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <ProtectedRoute requireAdmin={true}>
        <AdminLayout>{children}</AdminLayout>
      </ProtectedRoute>
    </main>
  );
}
