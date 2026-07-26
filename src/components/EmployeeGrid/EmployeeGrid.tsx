import "./EmployeeGrid.css";
import EmployeeCard from "../EmployeeCard/EmployeeCard";
import { employees } from "../../data/employees";

type Props = {
    search: string;
}



function EmployeeGrid({search}:Props) {

    const filteredEmployees = employees.filter((employee) =>
    employee.name
        .toLowerCase()
        .includes(search.toLowerCase())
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

