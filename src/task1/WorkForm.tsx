import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import type { WorkData, WorkFormProps } from "./types";

type FormData = Omit<WorkData,"id"> ;


const WorkForm = ({ onAddWork, onEditWork, editingWork } : WorkFormProps) => {

  const initialFormData: FormData = {
    
  }
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<{ [key in keyof FormData]?: string }>({});


  function handleChange() {
      
  }
  function handleCurrentlyWorking(checked: boolean) {
    
  }

  function validateForm() {
    
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // if (!validateForm()) {
    //   return;
    // }
    
  }

  return (
    <Card className="border-stone-200 w-[40%]">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-stone-900">
          {editingWork ? "Edit Work Experience" : "Add Work Experience"}
        </CardTitle>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-5">
        
        {/* Company Name */}
        <div className="space-y-1.5">
          <Label htmlFor="companyName" className="text-stone-700">
            Company Name <span className="text-red-500">*</span>
          </Label>
          <Input
          id="companyName"
          // value={formData.companyName}
            // onChange={}
            placeholder="Company Inc."
            className="border-stone-300 focus-visible:ring-stone-400"
          />
          {errors.companyName && (
              <p className="text-xs text-red-500">{errors.companyName}</p>
            )}
        </div>

        {/* Position */}
        <div className="space-y-1.5">
          <Label htmlFor="position" className="text-stone-700">
            Position <span className="text-red-500">*</span>
          </Label>
          <Input
          id="position"
          // value={formData.position}
            // onChange={}
            placeholder="Manager"
            className="border-stone-300 focus-visible:ring-stone-400"
          />
          {errors.position && (
              <p className="text-xs text-red-500">{errors.position}</p>
            )}
        </div>

        {/* Location */}
        <div className="space-y-1.5">
          <Label htmlFor="location" className="text-stone-700">Location</Label>
          <Input
          id="location"
          // value={formData.location}
          //   onChange={}
            placeholder="City, State"
            className="border-stone-300 focus-visible:ring-stone-400"
          />
          {errors.location && (
              <p className="text-xs text-red-500">{errors.location}</p>
            )}
        </div>

        {/* Date Fields Row */}
        <div className="grid grid-cols-2 gap-4">
          {/* Start Date */}
          <div className="space-y-1.5">
            <Label htmlFor="startDate" className="text-stone-700">
              Start Date <span className="text-red-500">*</span>
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="startDate"
                  variant="outline"
                  className={cn(
                    "w-full justify-between font-normal border-stone-300 hover:bg-stone-50",
                    !formData.startDate && "text-stone-400"
                  )}
                >
                  {formData.startDate ? format(formData.startDate, "PP") : "Select start date"}
                  <CalendarIcon className="h-4 w-4 text-stone-400" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  
                  mode="single"
                  // selected={formData.startDate}
                  // onSelect={}
                 
                />
              </PopoverContent>
            </Popover>
            {errors.startDate && (
              <p className="text-xs text-red-500">{errors.startDate}</p>
            )}
          </div>

          {/* End Date */}
          <div className="space-y-1.5">
            <Label htmlFor="endDate" className="text-stone-700">End Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                id="endDate"
                  variant="outline"
                  disabled={formData.currentlyWorking}
                  className={cn(
                    "w-full justify-between font-normal border-stone-300 hover:bg-stone-50",
                    !formData.endDate && "text-stone-400",
                    formData.currentlyWorking && "opacity-50 cursor-not-allowed"
                  )}
                >
                  {formData.endDate ? format(formData.endDate, "PP") : "Select end date"}
                  <CalendarIcon className="h-4 w-4 text-stone-400" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  // selected={  formData.endDate}
                  // onSelect={}
                />
              </PopoverContent>
            </Popover>
            {errors.endDate && (
              <p className="text-xs text-red-500">{errors.endDate}</p>
            )}
          </div>
        </div>

        {/* Currently Working Checkbox */}
        <div className="flex items-center space-x-2">
          <Checkbox
            id="currentlyWorking"
            // checked={formData.currentlyWorking}
            // onCheckedChange={handleCurrentlyWorking}
            className="border-stone-300 data-[state=checked]:bg-stone-900"
          />
          <Label
            htmlFor="currentlyWorking"
            className="text-sm font-normal text-stone-700 cursor-pointer"
          >
            Currently working
          </Label>
          
        </div>

        {/* Work Summary */}
        <div className="space-y-1.5">
          <Label htmlFor="summary" className="text-stone-700">Work Summary</Label>
          <Textarea
          // value={formData.summary}
            // onChange={}
            id="summary"
            placeholder="Describe your responsibilities and achievements..."
            rows={4}
            className="border-stone-300 focus-visible:ring-stone-400 resize-none"
          />
        </div>

        <CardAction className="flex gap-4">
          {/* Add Button */}
        <Button type="submit" >
          {editingWork ? "Edit Work Experience" : "Add Work Experience"}
        </Button>
        {
          editingWork && (
            <Button variant={"outline"} >
              Cancel
            </Button>
          )
        }
        </CardAction>
      </CardContent>
      </form>
    </Card>
  );
};

export default WorkForm;