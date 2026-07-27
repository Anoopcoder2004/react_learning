import { useState } from "react";
import Header from "../Header/Header";
import SearchBar from "../SearchBar/SearchBar";
import DepartmentFilter from "../DepartmentFilter/DepartmentFilter";
import EmployeeGrid from "../EmployeeGrid/EmployeeGrid";
import { useEmployees } from "../../hooks/useEmployees";

import useDebounce from "../../hooks/useDebounce";

function Home() {

    const { employees, loading, error } = useEmployees();

    const [search, setSearch] = useState("");

    const debouncedSearch = useDebounce(search, 500);

    return (
        <>
            <Header />

            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            <DepartmentFilter
                employees={employees}
            />

            <EmployeeGrid
                employees={employees}
                search={debouncedSearch}
                loading={loading}
                error={error}
            />
        </>
    );
}

export default Home;