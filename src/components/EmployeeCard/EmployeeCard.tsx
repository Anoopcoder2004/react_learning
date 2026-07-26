import type { Employee } from "../../types/Employee";
import "./EmployeeCard.css";

type Props = {
  employee: Employee;
};

function EmployeeCard({ employee }: Props) {
  return (
    <div className="employee-card">
      <h3>{employee.name}</h3>
      <p>{employee.role}</p>
      <span>{employee.department}</span>
    </div>
  );
}

export default EmployeeCard;