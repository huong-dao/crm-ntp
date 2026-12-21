export const NEW_ADMINISTRATIVE_UNIT_HEADERS = [
  "Mã",
  "Tên",
  "Cấp",
  "Mã TP",
  "Tỉnh / Thành Phố",
] as const;

export type ParsedNewAdministrativeUnits = {
  provinces: { code: string; name: string }[];
  wards: {
    code: string;
    name: string;
    level: string;
    provinceCode: string;
  }[];
};

function normalizeHeader(value: string): string {
  return value.replace(/^﻿/, "").replace(/\s+/g, " ").trim();
}

function normalizeCell(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function validateNewAdministrativeUnitHeaders(
  headers: string[]
): string | null {
  if (headers.length < NEW_ADMINISTRATIVE_UNIT_HEADERS.length) {
    return "File thiếu cột — cần đủ 5 cột: Mã, Tên, Cấp, Mã TP, Tỉnh / Thành Phố";
  }

  for (let i = 0; i < NEW_ADMINISTRATIVE_UNIT_HEADERS.length; i++) {
    if (normalizeHeader(headers[i]) !== NEW_ADMINISTRATIVE_UNIT_HEADERS[i]) {
      return `Cột ${i + 1} phải là "${NEW_ADMINISTRATIVE_UNIT_HEADERS[i]}"`;
    }
  }

  return null;
}

export function parseNewAdministrativeUnitRows(
  rows: string[][]
): ParsedNewAdministrativeUnits {
  const provinceMap = new Map<string, string>();
  const wardMap = new Map<string, { name: string; level: string; provinceCode: string }>();

  for (const row of rows) {
    if (row.length < 5) continue;

    const [wardCode, wardName, level, provinceCode, provinceName] = row.map(
      (cell) => normalizeCell(cell)
    );

    if (!wardCode || !provinceCode) continue;

    provinceMap.set(provinceCode, provinceName);
    wardMap.set(wardCode, { name: wardName, level, provinceCode });
  }

  return {
    provinces: [...provinceMap.entries()].map(([code, name]) => ({ code, name })),
    wards: [...wardMap.entries()].map(([code, value]) => ({
      code,
      name: value.name,
      level: value.level,
      provinceCode: value.provinceCode,
    })),
  };
}

export function parseNewAdministrativeUnitSpreadsheetRows(
  rows: string[][]
): { ok: true; data: ParsedNewAdministrativeUnits } | { ok: false; error: string } {
  if (rows.length < 2) {
    return { ok: false, error: "File không có dữ liệu" };
  }

  const headerError = validateNewAdministrativeUnitHeaders(rows[0]);
  if (headerError) {
    return { ok: false, error: headerError };
  }

  const data = parseNewAdministrativeUnitRows(rows.slice(1));
  if (data.provinces.length === 0) {
    return { ok: false, error: "Không tìm thấy tỉnh/thành phố hợp lệ" };
  }

  return { ok: true, data };
}
