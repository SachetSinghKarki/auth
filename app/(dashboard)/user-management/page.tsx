import { authIsRequired } from "@/lib/auth-utils";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import UserManagementForm from "./user-client";

const Page = async () => {
  const session = await authIsRequired();

  if (session.user.role !== "superadmin") {
    redirect("/");
  }

  const { users } = await auth.api.listUsers({
    headers: await headers(),
    query: {
      limit: 100,
      sortBy: "createdAt",
      sortDirection: "desc",
    },
  });

  const tableUsers = users.map((user) => ({
    ...user,
    role: user.role ?? "user",
    hasDeletePermission: true,
  }));

  return (
    <section className="w-full rounded-[2rem] border border-border/60 bg-[radial-gradient(circle_at_top_left,rgba(15,23,42,0.06),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.96),rgba(248,250,252,0.98))] p-4 shadow-[0_30px_120px_rgba(15,23,42,0.10)] sm:p-6 lg:p-8 dark:bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.10),transparent_28%),linear-gradient(180deg,rgba(17,24,39,0.96),rgba(3,7,18,0.98))]">
      <UserManagementForm users={tableUsers} />
    </section>
  );
};

export default Page;
