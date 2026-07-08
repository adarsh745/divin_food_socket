import React from "react";

export const Button = ({
    title,
    icon,
    variant = "primary",
    onClick,
    className = "",
}) => {
    return (
        <button
            onClick={onClick}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D35219] cursor-pointer ${variant === "primary"
                ? "bg-[#D35219] hover:bg-[#F6944B] text-white shadow-sm hover:shadow-md"
                : variant === "secondary"
                    ? "bg-[#F6944B] hover:bg-[#D35219] text-white shadow-sm hover:shadow-md"
                    : variant === "outline"
                        ? "border border-[#D35219] text-[#D35219] hover:bg-[#FDEBD0]"
                        : ""
                } ${className}`}
        >
            {icon && <span className="w-4 h-4 flex items-center justify-center">{icon}</span>}
            <span>{title}</span>
        </button>
    );
};
