import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { format } from "date-fns";
import { BriefcaseBusiness, Calendar, MapPin, Pencil, Trash2 } from "lucide-react";
import type { WorkDisplayProps } from "./types";

 
const dummyWorkExperiences = [
  {
    id: "1",
    companyName: "ABC",
    position: "Senior Software Engineer",
    location: "Mountain View, CA",
    startDate: new Date("2022-01-01"),
    endDate: undefined,
    currentlyWorking: true,
    summary:
      "Led development of core search features. Mentored junior developers and conducted code reviews.",
  },
  {
    id: "2",
    companyName: "XYZ",
    position: "Software Engineer",
    location: "Seattle, WA",
    startDate: new Date("2019-03-01"),
    endDate: new Date("2021-12-01"),
    currentlyWorking: false,
    summary:
      "Developed Azure cloud services. Collaborated with cross-functional teams to deliver scalable solutions.",
  },
];

const WorkDisplay = ({ workData, setEditingWork, onDeleteWork }: WorkDisplayProps) => {
  return (
    <Card className="border-stone-200 w-[60%]">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-stone-900">
          Work Experience
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {dummyWorkExperiences.map((work) => (
          <Card key={work.id} className="border-stone-200 bg-stone-50/50">
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1 space-y-2">
                  {/* Company Name */}
                  <div className="flex items-center gap-2">
                    <BriefcaseBusiness className="h-4 w-4 text-stone-500" />
                    <h4 className="font-medium text-stone-900">
                      {work.companyName}
                    </h4>
                  </div>

                  {/* Position */}
                  <p className="text-sm text-stone-700 ml-6">{work.position}</p>

                  {/* Location */}
                  {work.location && (
                    <div className="flex items-center gap-2 ml-6">
                      <MapPin className="h-3 w-3 text-stone-400" />
                      <span className="text-sm text-stone-500">
                        {work.location}
                      </span>
                    </div>
                  )}

                  {/* Date Range */}
                  <div className="flex items-center gap-2 ml-6">
                    <Calendar className="h-3 w-3 text-stone-400" />
                    <span className="text-sm text-stone-500">
                      {format(new Date(work.startDate as Date), "PP")} - {work.currentlyWorking ? "Present" : format(new Date(work.endDate as Date), "PP")}
                    </span>
                  </div>

                  {/* Summary */}
                  {work.summary && (
                    <p className="text-sm text-stone-600 ml-6 mt-2">
                      {work.summary}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-1">
                  <Button
                    
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-stone-500 hover:text-stone-700 hover:bg-stone-200"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                  
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-stone-500 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
};

export default WorkDisplay;