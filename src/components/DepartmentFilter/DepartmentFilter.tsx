import "./DepartmentFilter.css";
import type { Employee } from "../../types/Employee";

type Props = {
    employees: Employee[];
};

function DepartmentFilter({ employees }: Props) {

    const departments = [
        "All Departments",
        ...new Set(employees.map(employee => employee.department))
    ];

    return (
        <div className="department-filter">
            <select>
                {departments.map(department => (
                    <option
                        key={department}
                        value={department}
                    >
                        {department}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default DepartmentFilter;