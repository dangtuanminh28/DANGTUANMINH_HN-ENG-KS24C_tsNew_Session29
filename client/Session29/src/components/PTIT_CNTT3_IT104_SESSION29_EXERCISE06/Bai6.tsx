import { useEffect } from "react";
import axios from "axios";

type StudentSimple = {
    id: number;
    name: string;
    age: number;
    email: string;
    address: string;
    phone: string;
};

const createStudent = async (student: StudentSimple) => {
    try {
        const response = await axios.post("http://localhost:3000/student", student);
        console.log("Kết quả từ server:", response.data);
        return response.data;
    } catch (error) {
        console.error("Lỗi khi thêm sinh viên:", error);
        return null;
    }
};

export default function Bai6() {
    useEffect(() => {
        const newStudent: StudentSimple = {
            id: 6,
            name: "Giang",
            age: 10,
            email: "giang@gmail.com",
            address: "Hà Tĩnh",
            phone: "0437-345-876"
        };

        createStudent(newStudent);
    }, []);

    return (
        <div>
            <h2>Bài 6</h2>
        </div>
    );
}