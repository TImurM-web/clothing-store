'use client'
import React, {useState} from "react";
import Image from "next/image";
import Link from "next/link";

function Header() {
    const [open, setOpen] = useState(false)

    return(
        <div  className="header">
            <Link href='/' className="logo-a"><div className="logo">motorsClubs</div></Link>
            <nav>
                <ul>
                    <li><Link href='/'><Image src="/img/free-icon-font-search-3917061.png" alt="поиск" width={24}
                                                       height={24}/></Link></li>
                    <li><Link href='/account'><Image src="/img/free-icon-font-user-3917688.png" alt="" width={24}
                                                     height={24}/></Link></li>
                    <li><Link href='/cart'><Image src="/img/free-icon-font-shopping-bag-3916639.png" alt="" width={24}
                                                  height={24}/></Link></li>
                    <li onClick={()=>setOpen(!open)}>меню</li>
                    <div className={`menu-overlay ${open ? 'active' : ''}`}></div>



                </ul>
            </nav>
        </div>
    )
}

export default Header;
