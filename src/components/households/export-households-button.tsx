"use client";

import { useSearchParams } from "next/navigation";
import type { HouseholdStatus } from "@prisma/client";
import { exportHouseholds } from "@/actions/household-actions";
import { ExportExcelButton } from "@/components/shared/export-excel-button";

const HOUSEHOLD_STATUSES: HouseholdStatus[] = ["active", "inactive"];

export function ExportHouseholdsButton() {
  const searchParams = useSearchParams();

  return (
    <ExportExcelButton
      onExport={() => {
        const status = searchParams.get("status");

        return exportHouseholds({
          search: searchParams.get("search") || undefined,
          status:
            status && HOUSEHOLD_STATUSES.includes(status as HouseholdStatus)
              ? (status as HouseholdStatus)
              : undefined,
          visitTeamId: searchParams.get("visitTeamId") || undefined,
        });
      }}
    />
  );
}
