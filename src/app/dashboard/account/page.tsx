import { UnderMaintainance } from "@/components/admin/under-maintainance";
import { UserLayout } from "@/components/admin/user-layout";

export default function page() {
  return (
    <UserLayout>
      <UnderMaintainance />
    </UserLayout>
  );
}
