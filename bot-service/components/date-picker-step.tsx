"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DatePickerStepProps {
  onSelectDate: (date: Date) => void;
  selectedDate?: Date | null;
}

export const DatePickerStep: React.FC<DatePickerStepProps> = ({
  onSelectDate,
  selectedDate: initialSelected,
}) => {
  const [currentMonthDate, setCurrentMonthDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(
    initialSelected || new Date()
  );

  const monthNames = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];

  const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const year = currentMonthDate.getFullYear();
  const month = currentMonthDate.getMonth();

  const totalDays = getDaysInMonth(year, month);
  const startDay = getFirstDayOfMonth(year, month);

  const prevMonth = () => {
    setCurrentMonthDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonthDate(new Date(year, month + 1, 1));
  };

  const handleDayClick = (dayNumber: number) => {
    const clickedDate = new Date(year, month, dayNumber);
    setSelectedDate(clickedDate);
    onSelectDate(clickedDate);
  };

  const isPastDate = (dayNumber: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dateToCheck = new Date(year, month, dayNumber, 0, 0, 0, 0);
    return dateToCheck < today;
  };

  const isToday = (dayNumber: number) => {
    const today = new Date();
    return (
      today.getDate() === dayNumber &&
      today.getMonth() === month &&
      today.getFullYear() === year
    );
  };

  const isSelected = (dayNumber: number) => {
    return (
      selectedDate.getDate() === dayNumber &&
      selectedDate.getMonth() === month &&
      selectedDate.getFullYear() === year
    );
  };

  return (
    <div className="w-full rounded-2xl border border-border bg-card p-4 shadow-sm">
      {/* Month Navigation */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-bold text-card-foreground">
          {monthNames[month]} {year}
        </h3>
        <div className="flex gap-1">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={prevMonth}
            className="rounded-lg"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={nextMonth}
            className="rounded-lg"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 text-center text-xs font-semibold text-muted-foreground mb-2">
        {daysOfWeek.map((day) => (
          <div key={day} className="py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {Array.from({ length: startDay }).map((_, i) => (
          <div key={`empty-${i}`} className="p-2" />
        ))}
        {Array.from({ length: totalDays }).map((_, i) => {
          const dayNumber = i + 1;
          const selected = isSelected(dayNumber);
          const disabled = isPastDate(dayNumber);
          return (
            <button
              key={dayNumber}
              disabled={disabled}
              onClick={() => !disabled && handleDayClick(dayNumber)}
              className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition-all ${
                disabled
                  ? "opacity-30 cursor-not-allowed text-muted-foreground"
                  : selected
                  ? "bg-[#235334] font-bold text-white shadow-md"
                  : isToday(dayNumber)
                  ? "border border-[#235334] text-[#235334]"
                  : "text-card-foreground hover:bg-muted"
              }`}
            >
              {dayNumber}
            </button>
          );
        })}
      </div>
    </div>
  );
};
