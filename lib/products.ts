// import { cacheLife } from "next/cache";


// const PRODUCTS_API = process.env.PRODUCTS_API || "https://dummyjson.com"


// export type PorductCard = {
//     id: number;
//     title: string;
//     price: number;
//     thumbnail: string;
//     rating: number;
//     category: string;
// }


// export type Product = PorductCard & {
//     description: string;
//     images: string[];
//     stock: number;
//     brand?: string;
//     discountPercentage: number;
// }

// export type ProductPage = { products: PorductCard[]; totle: number; skip: number, limit: number };

// export type Category = { slug: string; name: string; }

// export const PAGE_SIZE = 12;

// const CARD_FILDS = "title,price,thumbnail,rating,category";



// export async function getJson(path: string): Promise<T> {
//     const res = await fetch(`${PRODUCTS_API}${path}`)
//     if (!res.ok) {
//         throw new Error(`products API ${res.status} : ${path}`)
//     }
//     return res.json()
// }


// export async function getProducts(q: string, pages: number): Promise<ProductPage> {
//     "use cache"
//     cacheLife("hours")
//     const params = new URLSearchParams({
//         limit: String(PAGE_SIZE),
//         skip: String((pages - 1) * PAGE_SIZE),
//         select: CARD_FILDS
//     });
//     if (q) params.set("q", q)
//     return getJson<ProductPage>(`/products${q ? "/search" : ""}?${params}`)
// }

// export async function getProduct(id: string): Promise<Product | null> {
//      "use cache"
//     cacheLife("hours")

//     const res  = await fetch(`${PRODUCTS_API}/products/${encodeURIComponent(id)}`)
//     if(res.status == 404 ) return  null;
//     if(!res.ok){
//         throw new Error(`Products API ${res.status} : /products/${id}`)
//     }
//     return res.json()
// }


