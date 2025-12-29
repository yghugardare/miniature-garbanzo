export interface WorkData {
  id: string;
  companyName: string;
  position: string;
  location?: string;
  startDate?: Date;
  endDate?: Date;
  summary?: string;
  currentlyWorking?: boolean;
}



export interface WorkFormProps {
    onAddWork: (entry: WorkData) => void;
    onEditWork: (entry: WorkData) => void;
    editingWork: WorkData | null;
    
}

export interface WorkDisplayProps { 
    workData: WorkData[];
    setEditingWork: (work: WorkData) => void;
    onDeleteWork: (id: string) => void;
}
