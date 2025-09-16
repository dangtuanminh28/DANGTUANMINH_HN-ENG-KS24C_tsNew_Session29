import { useEffect } from "react";
import axios from "axios";

type Student = {
    id: number;
    student_name: string;
    email: string;
    address: string;
    phone: string;
    status: string;
    created_at: string;
};

const getAllStudent = async (): Promise<Student[]> => {
    try {
        const response = await axios.get("http://localhost:3000/student");
        return response.data as Student[];
    } catch (error) {
        console.error("Lỗi khi gọi API:", error);
        return [];
    }
};

export default function Bai3va4() {
    useEffect(() => {
        getAllStudent().then((students) => {
            console.log("Danh sách sinh viên:");
            students.forEach((e) => {
                console.log(
                    `ID: ${e.id} - Tên: ${e.student_name} - Email: ${e.email} - Trạng thái: ${e.status} - Thời gian thêm: ${e.created_at}`
                );
            });
        });
    }, []);

    return (
        <div>
            <h2>Bài 3 và bài 4</h2>
        </div>
    );
}
