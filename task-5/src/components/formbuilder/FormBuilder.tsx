import { useState } from "react";
import FieldEditor from "./FieldEditor";
import PreviewForm from "./PreviewForm";
import type { FormField, FieldType } from "../../types";

const FIELD_TYPES: FieldType [] = ["text", "email", "number"];

function FormBuilder() {
  const [fields, setFields] = useState<FormField[]>([]);

  const addField = () => {
    const newField: FormField = {
      id: Date.now(),
      label: "New Field",
      type: "text",
      required: false,
    };
    setFields(prev => [...prev, newField]);
  };

  const updateField = (id: number, updatedField: FormField) => {
    setFields(prev =>
      prev.map(f => (f.id === id ? updatedField : f))
    );
  };

  const deleteField = (id: number) => {
    setFields(prev => prev.filter(f => f.id !== id));
  };

  return (
    <div className="grid grid-cols-2 gap-6">
      
      {/* BUILDER */}
      <div className="bg-white p-4 rounded shadow">
        <button
          onClick={addField}
          className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
        >
          + Add Field
        </button>

        {fields.map(field => (
          <FieldEditor
            key={field.id}
            field={field}
            updateField={updateField}
            deleteField={deleteField}
            FIELD_TYPES={FIELD_TYPES}
          />
        ) )}
      </div>

      {/* PREVIEW */}
      <div className="bg-white p-4 rounded shadow">
        <PreviewForm fields={fields} />
      </div>
    </div>
  );
}

export default FormBuilder;