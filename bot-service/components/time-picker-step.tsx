"use client";

import React, { useState } from "react";

interface TimePickerStepProps {
  onSelectTime: (time: string) => void;
  selectedTime?: string | null;
  selectedDate?: Date | null;
}

const DEFAULT_TIME_SLOTS = [
  "09:00",
  "09:45",
  "10:30",
  "11:15",
  "14:00",
  "15:00",
  "16:30",
  "17:30",
];

export const TimePickerStep: React.FC<TimePickerStepProps> = ({
  onSelectTime,
  selectedTime: initialTime,
  selectedDate,
}) => {
  const [selected, setSelected] = useState<string | null>(initialTime || null);

  const now = new Date();
  const isTodaySelected =
    selectedDate &&
    selectedDate.getDate() === now.getDate() &&
    selectedDate.getMonth() === now.getMonth() &&
    selectedDate.getFullYear() === now.getFullYear();

  const isSlotPast = (slot: string) => {
    if (!isTodaySelected) return false;
    const [hours, minutes] = slot.split(":").map(Number);
    const slotDate = new Date();
    slotDate.setHours(hours, minutes, 0, 0);
    return slotDate <= now;
  };

  const handleSelect = (slot: string) => {
    if (isSlotPast(slot)) return;
    setSelected(slot);
    onSelectTime(slot);
  };

  const availableSlots = DEFAULT_TIME_SLOTS.filter((slot) => !isSlotPast(slot));

  return (
    <div className="w-full space-y-3">
      <p className="text-xs font-semibold text-muted-foreground uppercase">
        Horários disponíveis
      </p>
      {availableSlots.length === 0 ? (
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-3 text-xs text-amber-600 font-medium">
          Não há mais horários disponíveis para hoje. Por favor, escolha outra data no calendário.
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {DEFAULT_TIME_SLOTS.map((slot) => {
            const isSelected = selected === slot;
            const disabled = isSlotPast(slot);
            return (
              <button
                key={slot}
                disabled={disabled}
                onClick={() => handleSelect(slot)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                  disabled
                    ? "opacity-30 cursor-not-allowed border-border bg-muted text-muted-foreground line-through"
                    : isSelected
                    ? "border-[#235334] bg-[#235334] text-white shadow-sm"
                    : "border-border bg-card text-card-foreground hover:bg-muted"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
