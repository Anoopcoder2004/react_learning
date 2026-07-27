import "./EmployeeGrid.css";
import EmployeeCard from "../EmployeeCard/EmployeeCard";
import type { Employee } from "../../types/Employee";

type Props = {
    employees: Employee[];
    search: string;
    loading: boolean;
    error: string;
};

function EmployeeGrid({
    employees,
    search,
    loading,
    error
}: Props) {

    if (loading) {
        return <h2>Loading...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    const filteredEmployees = employees.filter(employee =>
        employee.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="employee-grid">
            {filteredEmployees.map(employee => (
                <EmployeeCard
                    key={employee.id}
                    employee={employee}
                />
            ))}
        </div>
    );
}

export default EmployeeGrid;