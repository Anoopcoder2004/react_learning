import "./DepartmentFilter.css";

function DepartmentFilter() {
  return (
    <div className="department-filter">
      <select>
        <option>All Departments</option>
        <option>Engineering</option>
        <option>Design</option>
        <option>HR</option>
      </select>
    </div>
  );
}

export default DepartmentFilter;