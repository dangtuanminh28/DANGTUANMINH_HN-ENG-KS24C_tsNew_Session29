import React, { useEffect } from "react";
import axios from "axios";

export default function Bai5() {
    const getStudentById = async (id: number) => {
        try {
            const response = await axios.get(`http://localhost:3000/student/${id}`);
            if (response.data) {
                console.log("Thông tin sinh viên:", response.data);
            } else {
                console.log("Không tìm thấy bản ghi");
            }
        } catch (error) {
            console.error("Lỗi khi lấy thông tin sinh viên:", error);
        }
    };

    useEffect(() => {
        getStudentById(7);
        getStudentById(1);
    }, []);

    return (
        <div>
            <h2>Bài 5</h2>
        </div>
    );
}