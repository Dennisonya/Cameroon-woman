"use client"

import { Button } from "@/components/ui/button"
import { Clock } from "lucide-react"

interface TimeSlotPickerProps {
  selectedTime: string | null
  onTimeSelect: (time: string) => void
}

const timeSlots = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
]

export function TimeSlotPicker({ selectedTime, onTimeSelect }: TimeSlotPickerProps) {
  return (
    <div className="bg-card rounded-lg border p-4">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="h-5 w-5 text-primary" />
        <h3 className="font-semibold">Select Time</h3>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-80 overflow-y-auto">
        {timeSlots.map((time) => (
          <Button
            key={time}
            variant={selectedTime === time ? "default" : "outline"}
            size="sm"
            onClick={() => onTimeSelect(time)}
            className={selectedTime === time ? "bg-primary hover:bg-primary/90" : ""}
          >
            {time}
          </Button>
        ))}
      </div>
    </div>
  )
}
