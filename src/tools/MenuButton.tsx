import React, { useState } from 'react'
interface PropsMenu{
    icon:string
    active?:boolean;
    action?:()=>void
}
export default function MenuButton({icon, active, action}:PropsMenu) {
    const Icon = ({icon}:any)=>  {
        switch (icon) {
        case "add":
            return (<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.17188 15.2969V9.01562H0.9375V6.39062H7.17188V0.15625H9.82812V6.39062H16.0625V9.01562H9.82812V15.2969H7.17188Z" fill="#4C7A6C"/>
            </svg>);
        default:
            return (<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.17188 15.2969V9.01562H0.9375V6.39062H7.17188V0.15625H9.82812V6.39062H16.0625V9.01562H9.82812V15.2969H7.17188Z" fill="#4C7A6C"/>
            </svg>);
    }
}
    return (
        <div  className="menu-btn_add" style={{
            borderWidth:active?5:2
        }}>
           <Icon icon={icon} />
        </div>
    )
}