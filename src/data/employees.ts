import type { Employee } from "../types/Employee";

const names = [
    "John",
    "Jane",
    "Alex",
    "Chris",
    "David",
    "Emily",
    "Sophia",
    "Liam",
    "Olivia",
    "Noah"
];

const roles = [
    "Frontend Developer",
    "Backend Developer",
    "UI Designer",
    "QA Engineer",
    "DevOps Engineer"
];

const departments = [
    "Engineering",
    "Design",
    "HR",
    "Finance"
];

export const employees: Employee[] = Array.from(
    { length: 1000 },
    (_, index) => ({
        id: index + 1,

        name:
            `${names[index % names.length]} ${index + 1}`,

        role:
            roles[index % roles.length],

        department:
            departments[index % departments.length],

        email:
            `employee${index + 1}@company.com`,

        phone:
            `98765${String(index).padStart(5, "0")}`
    })
);