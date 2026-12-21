import { getDepartments } from "@/actions/department-actions";
import { DepartmentTable } from "@/components/departments/department-table";
import { Button } from "@/components/ui/button";
import { AddIcon, CancelIcon, SearchIcon } from "@/lib/button-icons";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { DEFAULT_PAGE_SIZE } from "@/lib/member-list";
import { auth } from "@/lib/auth";

type SearchParams = Record<string, string | string[] | undefined>;

function pickParam(params: SearchParams, key: string): string | undefined {
  const value = params[key];
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value[0];
  return undefined;
}

export default async function DepartmentsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const session = await auth();
  const isAdmin = session?.user?.role === "admin";
  const params = await searchParams;
  const search = pickParam(params, "search");
  const pageRaw = pickParam(params, "page");
  const parsedPage = pageRaw ? parseInt(pageRaw, 10) : 1;
  const page = Number.isFinite(parsedPage) ? parsedPage : 1;

  const result = await getDepartments({
    search,
    page,
    pageSize: DEFAULT_PAGE_SIZE,
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Danh sách Ban ngành</h1>
        </div>
        {isAdmin && (
          <Button asChild icon={AddIcon}>
            <Link href="/departments/new">Thêm ban ngành</Link>
          </Button>
        )}
      </div>

      <form
        method="get"
        className="mt-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
      >
        <div className="flex flex-wrap items-end gap-4">
          <div className="min-w-[200px] flex-1 space-y-2">
            <Label htmlFor="department-search">Tìm kiếm</Label>
            <Input
              id="department-search"
              name="search"
              placeholder="Tên ban ngành..."
              defaultValue={search ?? ""}
            />
          </div>
          <Button type="submit" icon={SearchIcon}>Tìm</Button>
          {search && (
            <Button type="button" variant="outline" asChild icon={CancelIcon}>
              <a href="/departments">Xóa bộ lọc</a>
            </Button>
          )}
        </div>
      </form>

      <DepartmentTable
        departments={result.departments}
        total={result.total}
        page={result.page}
        pageSize={result.pageSize}
        totalPages={result.totalPages}
        search={search}
      />
    </div>
  );
}
