import useSWR from "swr"
import type { Unit } from "@/lib/types"

interface UnitsResponse {
    units: Unit[]
}

export interface UnitFilters {
    type?: string
    sort?: string
}

const BASE_URL =
    process.env.NEXT_PUBLIC_UNITS_API_URL ??
    "http://localhost:3000/api/public/units"

function buildUrl(filters: UnitFilters): string {
    const params = new URLSearchParams()

    if (filters.type && filters.type !== "all") {
        params.set("type", filters.type.replace(/\s/g, ""))
    }

    if (filters.sort) {
        params.set("sort", filters.sort)
    }

    const query = params.toString()
    return query ? `${BASE_URL}?${query}` : BASE_URL
}

const getUnits = async (url: string) => {
    const res = await fetch(url)

    if (!res.ok || res.status !== 200) {
        throw new Error("Failed to fetch units")
    }

    return res.json()
}

export const useUnits = (filters: UnitFilters = {}) => {
    const url = buildUrl(filters)
    const { data, error, isLoading } = useSWR<UnitsResponse>(url, getUnits)

    return {
        units: data?.units,
        error,
        isLoading,
    }
}