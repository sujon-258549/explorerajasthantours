"use client";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { CiLocationOn } from "react-icons/ci";

const cities = [
    "Abhaneri",
    "Delhi",
    "Goa",
    "Jaipur",
    "Pushkar",
    "Rajasthan",
    "Ranthambore",
    "Udaipur",
    "Varanasi",
];

const Location = () => {
    const [selectedCity, setSelectedCity] = useState("");

    return (
        <div >
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    {/* Make this a button element for accessibility and Radix support */}
                    <button className="flex gap-2 min-w-2xl -ml-3 lg:ml-0  items-center cursor-pointer outline-none p-2 rounded-md hover:bg-gray-50">
                        <CiLocationOn className="text-2xl text-gray-600" />
                        <div className="text-left">
                            <h4 className="text-sm font-medium text-gray-700">
                                {selectedCity || "Location"}
                            </h4>
                            <p className="text-xs w-full text-gray-500">
                                {selectedCity ? "Change location" : "Where are you going?"}
                            </p>
                        </div>
                    </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-56 max-h-80 overflow-y-auto">
                    <DropdownMenuLabel>Select Destination</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {cities.map((city) => (
                        <DropdownMenuItem
                            key={city}
                            onClick={() => setSelectedCity(city)}
                            className="cursor-pointer hover:bg-gray-100"
                        >
                            {city}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
};

export default Location;
