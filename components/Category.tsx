'use client'
import React, {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import Sort from "@/components/Sort";
import {useRouter} from "next/navigation";
function Category() {
    const categories = [
        {
            value: "all",
            label: "Все",
        },
        {
            value: "men",
            label: "Мужчинам",
        },
        {
            value: "women",
            label: "Женщинам",
        },
        {
            value: "hoodie",
            label: "Худи",
        },
        {
            value: "tshirt",
            label: "Футболки",
        },
        {
            value: "sneakers",
            label: "Кроссовки",
        },
    ];

    const router = useRouter();
    const [activeCategory, setActiveCategory] = useState(categories[0].value)



    return(
        <div className="filtersWrapper">

        <div  className="wrapper__category">
            {categories.map((category)=>(
                <div key={category.value} className={`category ${
                    activeCategory === category.value ? 'active' : ''
                }`}
                      onClick={()=>{setActiveCategory( category.value); router.push(`/?category=${category.value}`)  }  }>{category.label}</div>
            ))}



        </div>
            <Sort/>

        </div>
    )
}

export default Category