'use client'
import React, {useRef, useState, useEffect} from "react";
import {useRouter} from 'next/navigation'
function Sort() {
    const sortOptions = [
        { value: "popular", label: "популярные" },
        { value: "new", label: "сначала новые" },
        { value: "old", label: "сначала старые" },
        { value: "price_asc", label: "цена ↑" },
        { value: "price_desc", label: "цена ↓" },
    ];

    const [isOpen, setIsOpen] = useState(false);
    const [sort, setSort] = useState(sortOptions[0]);
    const sortrRef = useRef(null)

    const router = useRouter()


    useEffect(()=>{
        function handleClick(event) {
            if(!sortrRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('click', handleClick)

        return () => {
            document.removeEventListener("click", handleClick)
        }



    },[])



    return(
        <>


        <div className="sort__button" ref={sortrRef} onClick={()=> setIsOpen(!isOpen)}>
            Сорторовка: {sort.label}

                {isOpen && (
                    <div className="sort__modal">
                        {
                    sortOptions.map((obj) => (
                        <div key={obj.value} className="sort__item"
                             onClick={()=> {
                                 setSort(obj);
                                 router.push(`/?sort=${obj.value}`)
                                  } }> {obj.label} </div>
                    )) }
                    </div>

                )}

        </div >

        </>
    )
}


export default Sort
