import { useState } from "react";
import Header from "../Header/Header";
import SearchBar from "../SearchBar/SearchBar";
import DepartmentFilter from "../DepartmentFilter/DepartmentFilter";
import EmployeeGrid from "../EmployeeGrid/EmployeeGrid";

import useDebounce from "../../hooks/useDebounce";

function Home() {
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 500);

    return (
        <>
            <Header />
            <SearchBar
                search={search}
                setSearch={setSearch}
            />
            <DepartmentFilter />
            <EmployeeGrid search={debouncedSearch}/>
        </>
    );
}

export default Home;