import { useState } from "react";
import WorkDisplay from "./WorkDisplay";
import WorkForm from "./WorkForm";
import type { WorkData } from "./types";




function WorkFormManager() {
  const [workData, setWorkData] = useState<WorkData[]>([]);
  
  const [editingWork, setEditingWork] = useState<WorkData | null>(null);

  function handleAddWork() {
    
  }


  function handleDeleteWork() {
    
  }

  function handleEditWork() {
    
  }
  return (
    <div className="flex flex-col gap-4 w-full px-8 pt-4">
      <h2 className="text-2xl text-neutral-800 font-medium">Work Experience Form</h2>
      <div className="flex px-12 w-full gap-x-6">
        <WorkForm  editingWork={editingWork}  onAddWork={handleAddWork} onEditWork={handleEditWork} />
        <WorkDisplay workData={workData} setEditingWork={setEditingWork} onDeleteWork={handleDeleteWork} />
      </div>
    </div>
  )
}

export default WorkFormManager