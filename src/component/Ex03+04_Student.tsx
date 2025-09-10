import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";


const Student03: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [keyword, setKeyword] = useState(searchParams.get("studentName") || "");

    const handleSearch = () => {
        setSearchParams({ studentName: keyword });
    };

    return (
        <div>
            <input type="text" placeholder="Nhập từ khóa tìm kiếm" value={keyword} onChange={e => setKeyword(e.target.value)} />
            <button onClick={handleSearch}>Tìm kiếm</button>
            <p>Student Name: {searchParams.get("studentName")}</p>
        </div>
    );
};

export default Student03;
