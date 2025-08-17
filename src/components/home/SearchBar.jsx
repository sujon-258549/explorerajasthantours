"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import Location from "./modalAndDropdown/Location";

export default function SearchBar() {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  return (
    <div className="container">
      <div>
        <h1 className="text-3xl lg:text-6xl text-white text-center font-bold">
          Love where you're going

        </h1>
        <p className=" text-white text-center text-xl font-bold pt-5 md:pt-8 pb-8 md:pb-14">
          Book incredible things to do around the world.
        </p>
      </div>
      <div className="lg:flex items-center gap-4 bg-white rounded-md lg:rounded-full shadow-md  lg:pt-3 lg:pb-3 pt-3">
        {/* Location */}
        <div className="flex px-6 flex-col w-1/3">
          <Location />
        </div>

        {/* Divider */}
        <div className="lg:border-b-hidden border-b pt-3">

        </div>
        <div className="h-10 w-px lg:block hidden bg-gray-200 " />

        {/* Check in */}
        <div className="flex px-6 w-3xl pt-5 lg:pt-0 items-center">

          <div className="flex flex-col w-1/4 lg:pt-0">
            <label className="text-sm font-semibold flex items-center gap-1">
              <Calendar size={16} /> Date
            </label>
            <Input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="border-none shadow-none p-0 focus:ring-0 text-gray-600"
            />
          </div>

          {/* Divider */}
          <div className="h-10 w-px lg:block hidden bg-gray-200" />

          {/* Check out */}
          <div className="flex flex-col w-1/4">
            <label className="text-sm font-semibold flex items-center gap-1">
              <Calendar size={16} /> Check out
            </label>
            <Input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="border-none shadow-none p-0 focus:ring-0 text-gray-600"
            />
          </div>
        </div>

        {/* Search Button */}
        <button className=" w-full lg:rounded-full lg:w-[140px] py-3 mr-0 lg:mr-4 rounded-b-md lg:mt-0 mt-5   bg-orange-500 hover:bg-orange-600 px-6 lg:px-0 text-white font-semibold">
          Search
        </button>
      </div>
    </div>
  );
}
