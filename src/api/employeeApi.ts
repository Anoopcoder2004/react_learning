import axios from "axios";

const BASE_URL = "https://dummyjson.com";

export const getEmployees = async () => {
    const response = await axios.get(`${BASE_URL}/users`);

   return response.data.users.map((user: any) => ({
    id: user.id,
    name: `${user.firstName} ${user.lastName}`,
    department: user.company.department,
    email: user.email,
    image: user.image,
    age: user.age,
    designation: user.company.title
}));
};