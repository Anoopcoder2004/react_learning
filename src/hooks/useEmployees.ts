import { useEffect, useState } from "react";
import { getEmployees } from "../api/employeeApi";
import type { Employee } from "../types/Employee";

export function useEmployees() {

    const [employees, setEmployees] = useState<Employee[]>([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    useEffect(() => {

        async function fetchEmployees() {

            try {

                setLoading(true);

                setError("");

                const data = await getEmployees();

                setEmployees(data);

            } catch (err) {

                setError("Failed to fetch employees");

            } finally {

                setLoading(false);

            }
        }

        fetchEmployees();

    }, []);

    return {
        employees,
        loading,
        error
    };
}