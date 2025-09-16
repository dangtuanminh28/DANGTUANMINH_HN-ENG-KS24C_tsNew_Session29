import { useEffect } from "react";

type Product = {
    id: number;
    product_name: string;
    image: string;
    price: number;
    quantity: number;
    created_at: string;
};

export default function Bai1va2() {
    useEffect(() => {
        fetch("http://localhost:3000/product")
            .then((response) => response.json())
            .then((data: Product[]) => {
                console.log("Danh sách sản phẩm:", data);

                data.forEach((product) => {
                    console.log(
                        `Id:${product.id} - Tên sản phẩm:${product.product_name} - Ảnh:${product.image} - Giá:${product.price}đ -Số lượng: ${product.quantity} - Thời gian thêm: ${product.created_at}`
                    );
                });
            })
    }, []);

    return (
        <div>
            <h2>Bài 1 và 2</h2>
        </div>
    );
}
